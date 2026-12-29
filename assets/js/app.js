document.addEventListener('alpine:init', () => {
  const LANG_STORAGE_KEY = 'habini86_bi_lang';
  const THEME_STORAGE_KEY = 'habini86_bi_theme';

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' ? 'en' : 'pt';
    } catch (_) {
      return 'pt';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions in private browsing modes.
    }
  }

  function getSavedTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch (_) {
      return 'dark';
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_) {
      // Ignore storage restrictions in private browsing modes.
    }
  }

  Alpine.data('portfolioApp', () => ({
    lang: getSavedLang(),
    theme: getSavedTheme(),
    activeProjectIndex: 0,
    activePreviewIndex: 0,
    currentView: 'home',
    isIframeLoaded: false,
    hasPreconnected: false,
    emailCopied: false,
    consentStatus: null,
    showConsentBanner: false,

    init() {
      this.syncDocumentTheme();
      this.syncDocumentLang();
      this.syncViewFromHash();
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.init(this.getAnalyticsContext());
        this.consentStatus = window.PortfolioAnalytics.getConsent();
        this.showConsentBanner = this.consentStatus === null;
      }
      window.addEventListener('hashchange', () => this.syncViewFromHash());
      this.refreshIcons();
    },

    getAnalyticsContext() {
      const isProject = this.currentView === 'project' && this.currentProject;
      return {
        view: this.currentView,
        projectSlug: isProject ? (this.currentProject.slug || this.currentProject.id || '') : '',
        lang: this.lang,
        theme: this.theme
      };
    },

    syncAnalyticsView() {
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.enterScreen(this.getAnalyticsContext());
      }
    },

    trackEvent(target) {
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.trackInteraction(target, this.getAnalyticsContext());
      }
    },

    acceptCookies() {
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.setConsent('accepted', this.getAnalyticsContext());
      }
      this.consentStatus = 'accepted';
      this.showConsentBanner = false;
      this.refreshIcons();
    },

    declineCookies() {
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.setConsent('declined', this.getAnalyticsContext());
      }
      this.consentStatus = 'declined';
      this.showConsentBanner = false;
      this.refreshIcons();
    },

    reopenConsentBanner() {
      this.showConsentBanner = true;
      this.refreshIcons();
    },

    get config() {
      return window.PORTFOLIO_CONFIG || { profile: {}, i18n: { pt: {}, en: {} }, projects: [] };
    },

    get profile() {
      return this.config.profile || {};
    },

    get projects() {
      return this.config.projects || [];
    },

    get t() {
      const dict = this.config.i18n || {};
      return dict[this.lang] || dict.pt || {};
    },

    get currentProject() {
      return this.projects[this.activeProjectIndex] || this.projects[0] || null;
    },

    get currentCategory() {
      const cat = this.currentProject && this.currentProject.category;
      if (!cat) return '';
      return typeof cat === 'string' ? cat : (cat[this.lang] || cat.pt || '');
    },

    get currentTitle() {
      const title = this.currentProject && this.currentProject.title;
      if (!title) return '';
      return typeof title === 'string' ? title : (title[this.lang] || title.pt || '');
    },

    get currentStory() {
      const story = this.currentProject && this.currentProject.storytelling;
      if (!story) return { context: '', solution: '', findings: '', howToTest: '' };
      const localized = story[this.lang] || story.pt || {};
      return {
        context: localized.context || localized.problem || '',
        solution: localized.solution || localized.engineering || '',
        findings: localized.findings || localized.impact || '',
        howToTest: localized.howToTest || ''
      };
    },

    get currentBusinessContext() {
      const biz = this.currentProject && this.currentProject.businessContext;
      if (!biz) return { aboutBusiness: '', aboutData: '' };
      const localized = biz[this.lang] || biz.pt || {};
      return {
        aboutBusiness: localized.aboutBusiness || '',
        aboutData: localized.aboutData || ''
      };
    },

    get currentQuestions() {
      const qs = this.currentProject && this.currentProject.questions;
      if (!qs) return [];
      const localized = qs[this.lang] || qs.pt || [];
      if (!Array.isArray(localized)) return [];
      return localized.map((item) => ({
        page: item.page || '',
        question: item.question || '',
        answer: item.answer || '',
        reasoning: item.reasoning || ''
      }));
    },

    get currentKpis() {
      const kpis = this.currentProject && this.currentProject.kpis;
      if (!Array.isArray(kpis)) return [];
      return kpis.map((item) => ({
        value: typeof item.value === 'string' ? item.value : (item.value && (item.value[this.lang] || item.value.pt)) || '',
        label: typeof item.label === 'string' ? item.label : (item.label && (item.label[this.lang] || item.label.pt)) || '',
        accent: item.accent || 'slate'
      }));
    },

    get currentIframeTitle() {
      const prefix = this.t.iframeTitlePrefix || 'Power BI:';
      return `${prefix} ${this.currentTitle}`.trim();
    },

    get currentPreviews() {
      const list = this.currentProject && this.currentProject.previews;
      if (!Array.isArray(list)) return [];
      return list.map((item) => ({
        id: item.id || '',
        src: item.src || '',
        label: typeof item.label === 'string' ? item.label : (item.label && (item.label[this.lang] || item.label.pt)) || ''
      }));
    },

    get activePreview() {
      return this.currentPreviews[this.activePreviewIndex] || this.currentPreviews[0] || null;
    },

    selectPreview(index) {
      if (index < 0 || index >= this.currentPreviews.length) return;
      this.activePreviewIndex = index;
      const previewId = this.activePreview && this.activePreview.id ? this.activePreview.id : index;
      this.trackEvent(`preview_${previewId}`);
    },

    isValidLink(url) {
      return typeof url === 'string' && url.trim() !== '' && url.trim() !== '#';
    },

    kpiAccentClass(accent) {
      if (accent === 'gold' || accent === 'sky') return 'text-kpi-gold';
      if (accent === 'emerald' || accent === 'success') return 'text-semantic-success';
      if (accent === 'amber') return 'text-accent-link';
      return 'text-ink';
    },

    preconnectIframe() {
      if (this.hasPreconnected || !this.currentProject || !this.isValidLink(this.currentProject.iframeUrl)) {
        return;
      }
      try {
        const origin = new URL(this.currentProject.iframeUrl).origin;
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = origin;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
        this.hasPreconnected = true;
      } catch (_) {
        // Ignore malformed URLs in preconnect hint.
      }
    },

    projectTabLabel(project) {
      if (!project || !project.title) return '';
      return typeof project.title === 'string'
        ? project.title
        : (project.title[this.lang] || project.title.pt || project.slug || '');
    },

    projectCategory(project) {
      if (!project || !project.category) return '';
      return typeof project.category === 'string'
        ? project.category
        : (project.category[this.lang] || project.category.pt || '');
    },

    projectSummary(project) {
      if (!project || !project.summary) return '';
      return typeof project.summary === 'string'
        ? project.summary
        : (project.summary[this.lang] || project.summary.pt || '');
    },

    projectPreviewKpis(project) {
      const kpis = project && project.kpis;
      if (!Array.isArray(kpis)) return [];
      return kpis.slice(0, 2).map((item) => ({
        value: typeof item.value === 'string' ? item.value : (item.value && (item.value[this.lang] || item.value.pt)) || '',
        label: typeof item.label === 'string' ? item.label : (item.label && (item.label[this.lang] || item.label.pt)) || '',
        accent: item.accent || 'slate'
      }));
    },

    get catalogCountLabel() {
      if (this.projects.length === 1) {
        return this.t.catalogCountSingular || '1 case disponível';
      }
      return `${this.projects.length} ${this.t.catalogCountPlural || 'cases disponíveis'}`;
    },

    selectProject(index) {
      if (index === this.activeProjectIndex) return;
      if (index < 0 || index >= this.projects.length) return;
      this.activeProjectIndex = index;
      this.activePreviewIndex = 0;
      this.isIframeLoaded = false;
      this.hasPreconnected = false;
      this.refreshIcons();
    },

    selectAndScrollToProject(index) {
      if (index < 0 || index >= this.projects.length) return;
      if (index !== this.activeProjectIndex) {
        this.activeProjectIndex = index;
        this.activePreviewIndex = 0;
        this.isIframeLoaded = false;
        this.hasPreconnected = false;
        this.refreshIcons();
      }
      this.$nextTick(() => {
        const target = document.getElementById('active-project');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    },

    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    scrollToStage() {
      const target = document.getElementById('dashboard-stage');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },

    syncViewFromHash() {
      const hash = window.location.hash || '';
      if (hash.startsWith('#case/')) {
        const slug = decodeURIComponent(hash.slice(6));
        const idx = this.projects.findIndex((p) => p.slug === slug || p.id === slug);
        if (idx !== -1) {
          this.activeProjectIndex = idx;
          this.activePreviewIndex = 0;
          this.currentView = 'project';
          this.isIframeLoaded = false;
          this.hasPreconnected = false;
          this.syncAnalyticsView();
          this.refreshIcons();
          return;
        }
      }
      this.currentView = 'home';
      this.isIframeLoaded = false;
      this.syncAnalyticsView();
      this.refreshIcons();
    },

    openProject(index) {
      if (index < 0 || index >= this.projects.length) return;
      const project = this.projects[index];
      this.activeProjectIndex = index;
      this.activePreviewIndex = 0;
      this.currentView = 'project';
      this.isIframeLoaded = false;
      this.hasPreconnected = false;
      const targetHash = `#case/${encodeURIComponent(project.slug || project.id)}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.syncAnalyticsView();
      this.refreshIcons();
    },

    goHome() {
      this.currentView = 'home';
      this.isIframeLoaded = false;
      if (window.location.hash) {
        try {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        } catch (_) {
          window.location.hash = '';
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.syncAnalyticsView();
      this.refreshIcons();
    },

    loadIframe() {
      if (!this.currentProject || !this.currentProject.iframeUrl) return;
      this.isIframeLoaded = true;
      this.trackEvent('load_iframe');
      this.refreshIcons();
    },

    unloadIframe() {
      this.isIframeLoaded = false;
      this.refreshIcons();
    },

    copyEmail() {
      const email = this.profile && this.profile.email;
      if (!email) return;
      this.trackEvent('copy_email');
      const done = () => {
        this.emailCopied = true;
        this.refreshIcons();
        window.setTimeout(() => {
          this.emailCopied = false;
        }, 2500);
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(email).then(done).catch(() => this.fallbackCopy(email, done));
      } else {
        this.fallbackCopy(email, done);
      }
    },

    fallbackCopy(text, onDone) {
      try {
        const el = document.createElement('textarea');
        el.value = text;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        onDone();
      } catch (_) {
        // Ignore clipboard errors in restricted contexts.
      }
    },

    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      saveTheme(this.theme);
      this.syncDocumentTheme();
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.updateContext(this.getAnalyticsContext());
      }
      this.refreshIcons();
    },

    syncDocumentTheme() {
      document.documentElement.classList.toggle('dark', this.theme === 'dark');
      document.documentElement.classList.toggle('light', this.theme === 'light');
    },

    toggleLang() {
      this.lang = this.lang === 'pt' ? 'en' : 'pt';
      saveLang(this.lang);
      this.syncDocumentLang();
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.updateContext(this.getAnalyticsContext());
      }
      this.refreshIcons();
    },

    syncDocumentLang() {
      document.documentElement.lang = this.lang === 'en' ? 'en' : 'pt-BR';
      document.title = this.t.documentTitle || 'Portfólio BI | Habini86';
    },

    refreshIcons() {
      this.$nextTick(() => {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      });
    }
  }));
});
