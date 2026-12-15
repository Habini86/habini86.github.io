(function () {
  'use strict';

  var CONSENT_STORAGE_KEY = 'habini86_bi_consent';
  var VISITOR_COOKIE_NAME = 'habini_vid';
  var SESSION_STORAGE_KEY = 'habini86_bi_sid';
  var VISITOR_MAX_AGE_SECONDS = 15552000; // 180 dias
  var MAX_SCREEN_TIME_MS = 30 * 60 * 1000; // 30 minutos
  var MIN_SCREEN_TIME_MS = 1000;
  var IDLE_TIMEOUT_MS = 60000; // 60 segundos sem interação
  var HEARTBEAT_MS = 5000;

  var initialized = false;
  var listenersBound = false;
  var currentScreen = { view: '', projectSlug: '' };
  var currentScreenViewSent = false;
  var accumulatedMs = 0;
  var activeSince = null;
  var lastActivityAt = Date.now();
  var heartbeatId = null;
  var latestContext = { view: 'home', projectSlug: '', lang: 'pt', theme: 'dark' };

  function getAnalyticsConfig() {
    var cfg = window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.analytics;
    return cfg && typeof cfg === 'object' ? cfg : {};
  }

  function isDebugEnabled() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      return params.get('debug_analytics') === '1';
    } catch (_) {
      return false;
    }
  }

  function isLocalHost(hostname) {
    return hostname === 'localhost' || hostname === '127.0.0.1';
  }

  function shouldSendToEndpoint() {
    var cfg = getAnalyticsConfig();
    var endpoint = typeof cfg.endpointUrl === 'string' ? cfg.endpointUrl.trim() : '';
    if (!endpoint || endpoint.indexOf('https://') !== 0) {
      return false;
    }

    var hostname = (window.location && window.location.hostname) || '';
    if (isLocalHost(hostname)) {
      return Boolean(cfg.enableOnLocalhost) || isDebugEnabled();
    }

    var allowedHosts = Array.isArray(cfg.allowedHosts) ? cfg.allowedHosts : [];
    if (allowedHosts.length === 0) {
      return true;
    }
    return allowedHosts.indexOf(hostname) !== -1;
  }

  function generateUuid() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return window.crypto.randomUUID();
      }
      if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
        var bytes = new Uint8Array(16);
        window.crypto.getRandomValues(bytes);
        bytes[6] = (bytes[6] & 0x0f) | 0x40;
        bytes[8] = (bytes[8] & 0x3f) | 0x80;
        var hex = [];
        for (var i = 0; i < bytes.length; i += 1) {
          hex.push((bytes[i] + 0x100).toString(16).slice(1));
        }
        return (
          hex.slice(0, 4).join('') + '-' +
          hex.slice(4, 6).join('') + '-' +
          hex.slice(6, 8).join('') + '-' +
          hex.slice(8, 10).join('') + '-' +
          hex.slice(10, 16).join('')
        );
      }
    } catch (_) {
      // Fallback para ambientes sem Web Crypto.
    }

    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      var v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function getConsent() {
    try {
      var saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'accepted' || saved === 'declined') {
        return saved;
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  function saveConsent(choice) {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch (_) {
      // Ignora restrições de armazenamento em modo privado.
    }
  }

  function readCookie(name) {
    try {
      var prefix = name + '=';
      var parts = (document.cookie || '').split(';');
      for (var i = 0; i < parts.length; i += 1) {
        var item = parts[i].trim();
        if (item.indexOf(prefix) === 0) {
          return decodeURIComponent(item.slice(prefix.length));
        }
      }
    } catch (_) {
      // Ignora erros de leitura de cookie.
    }
    return '';
  }

  function writeVisitorCookie(value) {
    try {
      var isHttps = window.location && window.location.protocol === 'https:';
      var cookie =
        VISITOR_COOKIE_NAME + '=' + encodeURIComponent(value) +
        '; max-age=' + VISITOR_MAX_AGE_SECONDS +
        '; path=/; SameSite=Lax' +
        (isHttps ? '; Secure' : '');
      document.cookie = cookie;
    } catch (_) {
      // Ignora restrições de cookie.
    }
  }

  function clearTrackingIdentifiers() {
    try {
      var isHttps = window.location && window.location.protocol === 'https:';
      document.cookie =
        VISITOR_COOKIE_NAME + '=; max-age=0; path=/; SameSite=Lax' +
        (isHttps ? '; Secure' : '');
    } catch (_) {
      // Ignora restrições de cookie.
    }

    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (_) {
      // Ignora restrições de sessionStorage.
    }
  }

  function ensureVisitorAndSessionIds() {
    var visitorId = readCookie(VISITOR_COOKIE_NAME);
    if (!visitorId) {
      visitorId = generateUuid();
      writeVisitorCookie(visitorId);
    }

    var sessionId = '';
    try {
      sessionId = window.sessionStorage.getItem(SESSION_STORAGE_KEY) || '';
      if (!sessionId) {
        sessionId = generateUuid();
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, sessionId);
      }
    } catch (_) {
      sessionId = generateUuid();
    }

    return { visitorId: visitorId, sessionId: sessionId };
  }

  function getDeviceType() {
    var width = window.innerWidth || (document.documentElement && document.documentElement.clientWidth) || 1024;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  }

  function getReferrerHost() {
    try {
      if (!document.referrer) return '';
      var refHost = new URL(document.referrer).hostname || '';
      var currentHost = (window.location && window.location.hostname) || '';
      if (!refHost || refHost === currentHost) {
        return '';
      }
      return refHost;
    } catch (_) {
      return '';
    }
  }

  function normalizeContext(ctx) {
    var source = ctx && typeof ctx === 'object' ? ctx : {};
    return {
      view: source.view === 'project' ? 'project' : 'home',
      projectSlug: typeof source.projectSlug === 'string' ? source.projectSlug : '',
      lang: source.lang === 'en' ? 'en' : 'pt',
      theme: typeof source.theme === 'string' ? source.theme : ''
    };
  }

  function buildPayload(eventName, options) {
    var opts = options || {};
    var consent = getConsent();
    var isAccepted = consent === 'accepted';
    var ids = isAccepted ? ensureVisitorAndSessionIds() : { visitorId: '', sessionId: '' };
    var view = opts.view || currentScreen.view || latestContext.view || 'home';
    var projectSlug =
      typeof opts.projectSlug === 'string'
        ? opts.projectSlug
        : (currentScreen.projectSlug || latestContext.projectSlug || '');
    var rawDuration = Number(opts.durationMs);
    var durationMs = Number.isFinite(rawDuration) && rawDuration > 0 ? Math.round(rawDuration) : 0;

    return {
      event: eventName,
      consent: isAccepted ? 'accepted' : 'minimal',
      visitor_id: ids.visitorId,
      session_id: ids.sessionId,
      view: view,
      project_slug: view === 'project' ? projectSlug : '',
      duration_ms: durationMs,
      target: typeof opts.target === 'string' ? opts.target : '',
      lang: latestContext.lang || 'pt',
      theme: isAccepted ? (latestContext.theme || '') : '',
      device: getDeviceType(),
      referrer: isAccepted ? getReferrerHost() : '',
      host: (window.location && window.location.hostname) || '',
      ts: new Date().toISOString()
    };
  }

  function sendPayload(payload) {
    if (isDebugEnabled() && window.console && typeof window.console.debug === 'function') {
      window.console.debug('[PortfolioAnalytics]', payload);
    }

    if (!shouldSendToEndpoint()) {
      return;
    }

    var cfg = getAnalyticsConfig();
    var endpoint = cfg.endpointUrl.trim();
    var body = JSON.stringify(payload);

    try {
      if (typeof window.fetch === 'function') {
        window.fetch(endpoint, {
          method: 'POST',
          mode: 'no-cors',
          cache: 'no-cache',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
          body: body
        }).catch(function () {
          // Falha de rede silenciosa para não afetar a experiência do visitante.
        });
        return;
      }
    } catch (_) {
      // Continua para o fallback via sendBeacon.
    }

    try {
      if (navigator && typeof navigator.sendBeacon === 'function') {
        var blob = new Blob([body], { type: 'text/plain;charset=UTF-8' });
        navigator.sendBeacon(endpoint, blob);
      }
    } catch (_) {
      // Ignora erros de transporte.
    }
  }

  function isPageActive() {
    if (document.visibilityState === 'hidden') return false;
    if (typeof document.hasFocus === 'function') {
      return document.hasFocus();
    }
    return true;
  }

  function isIframeFocused() {
    try {
      return Boolean(document.activeElement && document.activeElement.tagName === 'IFRAME');
    } catch (_) {
      return false;
    }
  }

  function stopHeartbeat() {
    if (heartbeatId !== null) {
      window.clearInterval(heartbeatId);
      heartbeatId = null;
    }
  }

  function startHeartbeat() {
    if (heartbeatId !== null) return;
    heartbeatId = window.setInterval(function () {
      if (activeSince === null) {
        stopHeartbeat();
        return;
      }
      if (!isPageActive()) {
        pauseTimer();
        return;
      }
      if (!isIframeFocused() && Date.now() - lastActivityAt >= IDLE_TIMEOUT_MS) {
        pauseTimer();
      }
    }, HEARTBEAT_MS);
  }

  function pauseTimer() {
    if (activeSince !== null) {
      var elapsed = Date.now() - activeSince;
      if (elapsed > 0) {
        accumulatedMs += elapsed;
      }
      activeSince = null;
    }
    stopHeartbeat();
  }

  function resumeTimer() {
    if (activeSince === null && isPageActive()) {
      activeSince = Date.now();
      startHeartbeat();
    }
  }

  function flushScreenTime() {
    pauseTimer();

    if (!initialized || !currentScreen.view) {
      accumulatedMs = 0;
      return;
    }

    if (!currentScreenViewSent) {
      sendPayload(
        buildPayload('page_view', {
          view: currentScreen.view,
          projectSlug: currentScreen.projectSlug,
          durationMs: 0
        })
      );
      currentScreenViewSent = true;
    }

    var duration = Math.min(accumulatedMs, MAX_SCREEN_TIME_MS);
    accumulatedMs = 0;

    if (duration >= MIN_SCREEN_TIME_MS) {
      sendPayload(
        buildPayload('screen_time', {
          view: currentScreen.view,
          projectSlug: currentScreen.projectSlug,
          durationMs: duration
        })
      );
    }
  }

  function markUserActivity() {
    var now = Date.now();
    if (now - lastActivityAt < 1000 && activeSince !== null) {
      return;
    }
    lastActivityAt = now;
    if (activeSince === null && isPageActive()) {
      resumeTimer();
    }
  }

  function bindGlobalListeners() {
    if (listenersBound) return;
    listenersBound = true;

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') {
        flushScreenTime();
      } else if (document.visibilityState === 'visible') {
        lastActivityAt = Date.now();
        resumeTimer();
      }
    });

    window.addEventListener('blur', function () {
      window.setTimeout(function () {
        if (!isPageActive()) {
          pauseTimer();
        }
      }, 0);
    });

    window.addEventListener('focus', function () {
      lastActivityAt = Date.now();
      resumeTimer();
    });

    window.addEventListener('pagehide', function () {
      flushScreenTime();
    });

    var activityEvents = ['scroll', 'wheel', 'mousemove', 'mousedown', 'keydown', 'touchstart'];
    for (var i = 0; i < activityEvents.length; i += 1) {
      window.addEventListener(activityEvents[i], markUserActivity, { passive: true });
    }
  }

  function enterScreen(context) {
    latestContext = normalizeContext(context);

    if (
      initialized &&
      latestContext.view === currentScreen.view &&
      latestContext.projectSlug === currentScreen.projectSlug
    ) {
      return;
    }

    if (initialized && currentScreen.view) {
      flushScreenTime();
    }

    currentScreen = {
      view: latestContext.view,
      projectSlug: latestContext.projectSlug
    };
    accumulatedMs = 0;
    activeSince = null;
    lastActivityAt = Date.now();
    currentScreenViewSent = false;
    initialized = true;
    resumeTimer();

    sendPayload(
      buildPayload('page_view', {
        view: currentScreen.view,
        projectSlug: currentScreen.projectSlug,
        durationMs: 0
      })
    );
    currentScreenViewSent = true;
  }

  function init(context) {
    if (getConsent() !== 'accepted') {
      clearTrackingIdentifiers();
    }
    bindGlobalListeners();
    enterScreen(context);
  }

  function setConsent(choice, context) {
    if (choice !== 'accepted' && choice !== 'declined') {
      return;
    }

    if (context) {
      latestContext = normalizeContext(context);
    }

    saveConsent(choice);

    if (choice === 'accepted') {
      ensureVisitorAndSessionIds();
    } else {
      clearTrackingIdentifiers();
    }

    sendPayload(
      buildPayload('consent_choice', {
        target: choice,
        durationMs: 0
      })
    );

    if (!currentScreenViewSent && currentScreen.view) {
      sendPayload(
        buildPayload('page_view', {
          view: currentScreen.view,
          projectSlug: currentScreen.projectSlug,
          durationMs: 0
        })
      );
      currentScreenViewSent = true;
    }
  }

  function updateContext(context) {
    var normalized = normalizeContext(context);
    latestContext.lang = normalized.lang;
    latestContext.theme = normalized.theme;
  }

  function trackInteraction(target, context) {
    if (typeof target !== 'string' || !target) return;

    if (context) {
      latestContext = normalizeContext(context);
    }

    var consent = getConsent();
    if (consent !== 'accepted' && target !== 'load_iframe') {
      return;
    }

    sendPayload(
      buildPayload('interaction', {
        target: target,
        durationMs: 0
      })
    );
  }

  window.PortfolioAnalytics = {
    init: init,
    enterScreen: enterScreen,
    setConsent: setConsent,
    updateContext: updateContext,
    trackInteraction: trackInteraction,
    getConsent: getConsent
  };
})();
