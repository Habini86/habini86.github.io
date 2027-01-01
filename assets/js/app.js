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

  const SLUG_ALIASES = {
    '01-ih-nautical': '01-lh-nautical'
  };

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
    mobileMenuOpen: false,
    liveAnnouncement: '',
    lastFocusedCardIndex: null,
    revealObserver: null,
    cvMenuOpen: false,
    cvChecking: false,
    cvFeedback: null,
    activeTrack: 'all',
    activeCodeTabIndex: 0,
    copiedCodeId: '',
    activeSkillId: 'powerbi',
    contactPurpose: 'hiring',
    contactArea: 'data-bi',
    contactName: '',
    messageCopied: false,

    init() {
      this.syncDocumentTheme();
      this.syncDocumentLang();
      this.initRevealObserver();
      this.syncViewFromHash();
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.init(this.getAnalyticsContext());
        this.consentStatus = window.PortfolioAnalytics.getConsent();
        this.showConsentBanner = this.consentStatus === null;
      }
      window.addEventListener('hashchange', () => this.syncViewFromHash());
      window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          if (this.mobileMenuOpen) {
            this.closeMobileMenu(true);
          }
          if (this.cvMenuOpen) {
            this.closeCvMenu(true);
          }
        }
      });
      this.refreshIcons();
      this.observeReveals();
    },

    runTransition(callback) {
      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced && typeof document.startViewTransition === 'function') {
        document.startViewTransition(async () => {
          callback();
          await Alpine.nextTick();
        });
      } else {
        callback();
      }
    },

    initRevealObserver() {
      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || typeof window.IntersectionObserver !== 'function') {
        document.documentElement.classList.remove('has-reveal-io');
        document.querySelectorAll('[data-reveal], .reveal').forEach((el) => {
          el.classList.add('is-visible');
        });
        return;
      }

      document.documentElement.classList.add('has-reveal-io');
      if (this.revealObserver) return;

      this.revealObserver = new window.IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              this.revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
    },

    observeReveals() {
      this.$nextTick(() => {
        const targets = document.querySelectorAll('[data-reveal]:not(.is-visible), .reveal:not(.is-visible)');
        if (!targets.length) return;
        const prefersReduced =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced || !this.revealObserver) {
          targets.forEach((el) => el.classList.add('is-visible'));
          return;
        }
        const viewportThreshold = (window.innerHeight || 900) * 0.95;
        targets.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 || rect.height > 0) {
            if (rect.top < viewportThreshold) {
              el.classList.add('is-visible');
              return;
            }
          }
          this.revealObserver.observe(el);
        });
      });
    },

    get navAnchors() {
      const candidates = [
        { id: 'projetos', label: this.t.navProjects || 'Projetos' },
        { id: 'competencias', label: this.t.navSkills || 'Competências' },
        { id: 'trajetoria', label: this.t.navTrajectory || 'Trajetória' },
        { id: 'contato', label: this.t.navContact || 'Contato' }
      ];
      if (typeof document === 'undefined') return [];
      return candidates.filter((item) => Boolean(document.getElementById(item.id)));
    },

    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen;
      this.refreshIcons();
    },

    closeMobileMenu(restoreFocus = false) {
      if (!this.mobileMenuOpen) return;
      this.mobileMenuOpen = false;
      if (restoreFocus) {
        this.$nextTick(() => {
          const toggle = document.getElementById('mobile-menu-toggle');
          if (toggle && typeof toggle.focus === 'function') {
            toggle.focus();
          }
        });
      }
    },

    navigateToSection(sectionId) {
      this.closeMobileMenu(false);
      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const scrollBehavior = prefersReduced ? 'auto' : 'smooth';

      const performScroll = () => {
        this.$nextTick(() => {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
          }
        });
      };

      if (this.currentView !== 'home') {
        this.goHome({ skipScroll: true, skipFocus: true });
        this.$nextTick(performScroll);
      } else {
        performScroll();
      }
    },

    announce(message) {
      if (!message) return;
      this.liveAnnouncement = '';
      this.$nextTick(() => {
        this.liveAnnouncement = message;
      });
    },

    localizeText(val) {
      if (!val) return '';
      return typeof val === 'string' ? val : (val[this.lang] || val.pt || '');
    },

    get profileRole() {
      return this.localizeText(this.profile.role);
    },

    get profileLocation() {
      return this.localizeText(this.profile.location);
    },

    get profileEducationBadge() {
      return this.localizeText(this.profile.educationBadge);
    },

    get profileHighlights() {
      const list = Array.isArray(this.profile.highlights) ? this.profile.highlights : [];
      return list.map((item) => ({
        value: this.localizeText(item.value),
        label: this.localizeText(item.label),
        accent: item.accent || 'gold'
      }));
    },

    get cvOptions() {
      const list = Array.isArray(this.profile.cvOptions) ? this.profile.cvOptions : [];
      return list.map((opt) => ({
        id: opt.id,
        path: opt.path,
        filename: opt.filename || `${opt.id}.pdf`,
        label: this.localizeText(opt.label),
        desc: this.localizeText(opt.desc)
      }));
    },

    toggleCvMenu() {
      this.cvMenuOpen = !this.cvMenuOpen;
      if (this.cvMenuOpen) {
        this.refreshIcons();
      }
    },

    closeCvMenu(restoreFocus = false) {
      if (!this.cvMenuOpen) return;
      this.cvMenuOpen = false;
      if (restoreFocus) {
        this.$nextTick(() => {
          const btn = document.getElementById('cv-menu-toggle');
          if (btn && typeof btn.focus === 'function') {
            btn.focus();
          }
        });
      }
    },

    triggerFileDownload(path, filename) {
      const a = document.createElement('a');
      a.href = path;
      a.download = filename;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    },

    async handleCvDownload(option) {
      if (!option || this.cvChecking) return;
      this.cvChecking = true;
      this.cvFeedback = null;
      const tryHead = async (url) => {
        try {
          const res = await window.fetch(url, { method: 'HEAD', cache: 'no-store' });
          return res.ok;
        } catch (_) {
          return false;
        }
      };

      try {
        const exists = await tryHead(option.path);
        if (exists) {
          this.triggerFileDownload(option.path, option.filename);
          this.trackEvent(`download_cv_${option.id}`);
          this.cvFeedback = {
            type: 'downloaded',
            text: `${this.t.cvDownloadedPrefix || 'Download iniciado:'} ${option.label}.`
          };
          this.announce(this.cvFeedback.text);
          this.closeCvMenu(false);
          this.refreshIcons();
          return;
        }

        const other = this.cvOptions.find((item) => item.id !== option.id);
        if (other && (await tryHead(other.path))) {
          this.triggerFileDownload(other.path, other.filename);
          this.trackEvent(`download_cv_fallback_${other.id}`);
          this.cvFeedback = {
            type: 'fallback',
            text: `${this.t.cvFallbackPrefix || 'Baixei a versão disponível:'} ${other.label}.`
          };
          this.announce(this.cvFeedback.text);
          this.closeCvMenu(false);
          this.refreshIcons();
          return;
        }

        this.trackEvent('download_cv_unavailable');
        this.cvFeedback = {
          type: 'unavailable',
          title: this.t.cvUnavailableTitle || 'PDFs do currículo em atualização.',
          text: this.t.cvUnavailableBody || 'Você pode me chamar no LinkedIn ou enviar uma mensagem pronta abaixo.'
        };
        this.announce(`${this.cvFeedback.title} ${this.cvFeedback.text}`);
        this.closeCvMenu(false);
        this.refreshIcons();
      } finally {
        this.cvChecking = false;
      }
    },

    openContactForHiring() {
      this.contactPurpose = 'hiring';
      this.cvFeedback = null;
      this.closeCvMenu(false);
      this.navigateToSection('contato');
    },

    projectHref(project) {
      if (!project) return '#';
      return `#case/${encodeURIComponent(project.slug || project.id)}`;
    },

    handleProjectCardClick(event, projectOrIndex) {
      if (
        event &&
        (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      ) {
        return;
      }
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      if (typeof projectOrIndex === 'number') {
        this.lastFocusedCardIndex = projectOrIndex;
        this.openProject(projectOrIndex);
      } else if (projectOrIndex && typeof projectOrIndex === 'object') {
        const idx = this.projects.findIndex((p) => p.id === projectOrIndex.id || p.slug === projectOrIndex.slug);
        if (idx !== -1) {
          this.lastFocusedCardIndex = idx;
          this.openProject(idx);
        }
      } else if (typeof projectOrIndex === 'string') {
        this.openProjectBySlug(projectOrIndex);
      }
    },

    openProjectBySlug(slug) {
      const normalized = String(slug || '').trim().toLowerCase();
      const idx = this.projects.findIndex((p) => {
        return (p.slug || '').toLowerCase() === normalized || (p.id || '').toLowerCase() === normalized;
      });
      if (idx !== -1) {
        this.lastFocusedCardIndex = idx;
        this.openProject(idx);
      }
    },

    get availableTracks() {
      const counts = {};
      this.projects.forEach((p) => {
        const tr = p.track || 'bi';
        counts[tr] = (counts[tr] || 0) + 1;
      });
      const activeIds = Object.keys(counts);
      if (activeIds.length < 2) {
        return [];
      }
      const defs = Array.isArray(this.config.tracks) ? this.config.tracks : [];
      const result = [{ id: 'all', label: this.localizeText((defs.find((d) => d.id === 'all') || {}).label) || 'Todos', count: this.projects.length }];
      defs.forEach((def) => {
        if (def.id !== 'all' && counts[def.id]) {
          result.push({ id: def.id, label: this.localizeText(def.label), count: counts[def.id] });
        }
      });
      activeIds.forEach((id) => {
        if (!result.some((item) => item.id === id)) {
          result.push({ id, label: id, count: counts[id] });
        }
      });
      return result;
    },

    get filteredProjects() {
      if (this.activeTrack === 'all' || this.availableTracks.length < 2) {
        return this.projects;
      }
      return this.projects.filter((p) => (p.track || 'bi') === this.activeTrack);
    },

    selectTrack(trackId) {
      if (this.activeTrack === trackId) return;
      this.runTransition(() => {
        this.activeTrack = trackId;
        const trackObj = this.availableTracks.find((tr) => tr.id === trackId);
        const count = this.filteredProjects.length;
        if (this.t.announceTrackChanged && trackObj) {
          this.announce(`${this.t.announceTrackChanged} ${trackObj.label} (${count})`);
        }
        this.trackEvent(`filter_track_${trackId}`);
        this.refreshIcons();
        this.observeReveals();
      });
    },

    projectImpactDelta(project) {
      const delta = project && project.impactDelta;
      if (!delta) return null;
      const before = this.localizeText(delta.before);
      const after = this.localizeText(delta.after);
      if (!before || !after) return null;
      return { before, after };
    },

    get currentImpactDelta() {
      return this.projectImpactDelta(this.currentProject);
    },

    get currentStageMode() {
      const stage = this.currentProject && this.currentProject.stage;
      if (stage && typeof stage.mode === 'string' && stage.mode.trim()) {
        return stage.mode.trim();
      }
      return 'powerbi-embed';
    },

    get currentStageLayout() {
      const stage = this.currentProject && this.currentProject.stage;
      return stage && stage.layout === 'flow' ? 'flow' : 'pipeline';
    },

    get currentStageSteps() {
      const steps = this.currentProject && this.currentProject.stage && this.currentProject.stage.steps;
      if (!Array.isArray(steps)) return [];
      return steps.map((s, idx) => ({
        step: s.step || String(idx + 1).padStart(2, '0'),
        tag: this.localizeText(s.tag),
        title: this.localizeText(s.title),
        desc: this.localizeText(s.desc)
      }));
    },

    get currentCodeTabs() {
      const tabs = this.currentProject && this.currentProject.stage && this.currentProject.stage.codeTabs;
      if (!Array.isArray(tabs)) return [];
      return tabs.map((tab, idx) => ({
        id: tab.id || `code-${idx}`,
        label: this.localizeText(tab.label),
        lang: tab.lang || 'text',
        summary: this.localizeText(tab.summary),
        code: typeof tab.code === 'string' ? tab.code : ''
      }));
    },

    get activeCodeTab() {
      return this.currentCodeTabs[this.activeCodeTabIndex] || this.currentCodeTabs[0] || null;
    },

    selectCodeTab(idx) {
      if (idx < 0 || idx >= this.currentCodeTabs.length) return;
      this.activeCodeTabIndex = idx;
      const tab = this.activeCodeTab;
      if (tab && this.t.announcePreviewChanged) {
        this.announce(`${this.t.announcePreviewChanged} ${tab.label}`);
      }
    },

    handleCodeTabKeydown(event, idx) {
      const total = this.currentCodeTabs.length;
      if (total <= 1) return;
      let nextIdx = null;
      if (event.key === 'ArrowRight') nextIdx = (idx + 1) % total;
      else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + total) % total;
      else if (event.key === 'Home') nextIdx = 0;
      else if (event.key === 'End') nextIdx = total - 1;
      if (nextIdx === null) return;
      event.preventDefault();
      this.selectCodeTab(nextIdx);
      this.$nextTick(() => {
        const el = document.getElementById(`code-tab-${nextIdx}`);
        if (el && typeof el.focus === 'function') el.focus();
      });
    },

    copyCodeSnippet(code, id) {
      if (!code) return;
      const done = () => {
        this.copiedCodeId = id || 'active';
        if (this.t.announceCodeCopied) this.announce(this.t.announceCodeCopied);
        this.refreshIcons();
        window.setTimeout(() => {
          if (this.copiedCodeId === (id || 'active')) this.copiedCodeId = '';
        }, 2200);
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(code).then(done).catch(() => this.fallbackCopy(code, done));
      } else {
        this.fallbackCopy(code, done);
      }
    },

    get currentAuditLinks() {
      const p = this.currentProject;
      if (!p) return [];
      const iconMap = {
        pbip: 'folder-git-2',
        script: 'file-code-2',
        readme: 'file-text',
        data: 'file-spreadsheet',
        doc: 'book-open',
        workflow: 'workflow',
        sql: 'database'
      };
      if (Array.isArray(p.links) && p.links.length > 0) {
        return p.links
          .filter((item) => this.isValidLink(item.url))
          .map((item) => ({
            type: item.type || 'generic',
            label: this.localizeText(item.label) || this.t.auditGenericLinkBtn || 'Ver artefato',
            url: item.url,
            icon: iconMap[item.type] || 'external-link',
            external: item.type !== 'doc' && /^https?:\/\//i.test(item.url),
            track: item.track || (item.type === 'pbip' ? 'open_pbip' : item.type === 'doc' ? 'open_doc' : '')
          }));
      }
      const list = [];
      if (this.isValidLink(p.pbipFolderUrl)) {
        list.push({ type: 'pbip', label: this.t.auditPbipBtn, url: p.pbipFolderUrl, icon: 'folder-git-2', external: true, track: 'open_pbip' });
      }
      if (this.isValidLink(p.scriptUrl)) {
        list.push({ type: 'script', label: this.t.auditScriptBtn, url: p.scriptUrl, icon: 'file-code-2', external: true, track: '' });
      }
      if (this.isValidLink(p.projectReadmeUrl)) {
        list.push({ type: 'readme', label: this.t.auditReadmeBtn, url: p.projectReadmeUrl, icon: 'file-text', external: true, track: '' });
      }
      if (this.isValidLink(p.dataFolderUrl)) {
        list.push({ type: 'data', label: this.t.auditDataBtn, url: p.dataFolderUrl, icon: 'file-spreadsheet', external: true, track: '' });
      }
      if (this.isValidLink(p.docHtmlPath)) {
        list.push({ type: 'doc', label: this.t.auditDocBtn, url: p.docHtmlPath, icon: 'book-open', external: false, track: 'open_doc' });
      }
      return list;
    },

    get skillGroups() {
      const skillsCfg = this.config.skills || {};
      const groups = Array.isArray(skillsCfg.groups) ? skillsCfg.groups : [];
      const items = Array.isArray(skillsCfg.items) ? skillsCfg.items : [];
      return groups.map((g) => ({
        id: g.id,
        label: this.localizeText(g.label),
        items: items
          .filter((item) => item.groupId === g.id)
          .map((item) => ({
            id: item.id,
            groupId: item.groupId,
            name: this.localizeText(item.name),
            short: item.short || '',
            context: this.localizeText(item.context),
            summary: this.localizeText(item.summary),
            deliverables: (item.deliverables && (item.deliverables[this.lang] || item.deliverables.pt)) || [],
            evidences: Array.isArray(item.evidences)
              ? item.evidences.map((ev) => ({
                  type: ev.type,
                  target: ev.target,
                  label: this.localizeText(ev.label)
                }))
              : []
          }))
      }));
    },

    get allSkills() {
      return this.skillGroups.flatMap((g) => g.items);
    },

    get activeSkill() {
      return this.allSkills.find((s) => s.id === this.activeSkillId) || this.allSkills[0] || null;
    },

    selectSkill(skillId, shouldAnnounce = true) {
      const target = this.allSkills.find((s) => s.id === skillId);
      if (!target) return;
      this.activeSkillId = target.id;
      if (shouldAnnounce && this.t.announceSkillChanged) {
        this.announce(`${this.t.announceSkillChanged} ${target.name}`);
      }
      this.trackEvent(`skill_${target.id}`);
      this.refreshIcons();
    },

    handleSkillKeydown(event, skillId) {
      const list = this.allSkills;
      const idx = list.findIndex((s) => s.id === skillId);
      if (idx === -1 || list.length <= 1) return;
      let nextIdx = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIdx = (idx + 1) % list.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIdx = (idx - 1 + list.length) % list.length;
      } else if (event.key === 'Home') {
        nextIdx = 0;
      } else if (event.key === 'End') {
        nextIdx = list.length - 1;
      }
      if (nextIdx === null) return;
      event.preventDefault();
      const nextSkill = list[nextIdx];
      this.selectSkill(nextSkill.id, true);
      this.$nextTick(() => {
        const el = document.getElementById(`skill-key-${nextSkill.id}`);
        if (el && typeof el.focus === 'function') {
          el.focus();
        }
      });
    },

    openSkillEvidence(evidence) {
      if (!evidence || !evidence.target) return;
      if (evidence.type === 'case') {
        this.openProjectBySlug(evidence.target);
        return;
      }
      if (evidence.type === 'exp') {
        const prefersReduced =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const focusTarget = () => {
          this.$nextTick(() => {
            const el = document.getElementById(evidence.target);
            if (!el) return;
            const details = el.querySelector('details');
            if (details) details.open = true;
            el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
            if (typeof el.focus === 'function') {
              el.focus({ preventScroll: true });
            }
          });
        };
        if (this.currentView !== 'home') {
          this.goHome({ skipScroll: true, skipFocus: true });
          this.$nextTick(focusTarget);
        } else {
          focusTarget();
        }
      }
    },

    get experienceList() {
      const list = (this.config.career && Array.isArray(this.config.career.experience)) ? this.config.career.experience : [];
      return list.map((exp) => ({
        id: exp.id,
        current: Boolean(exp.current),
        company: exp.company,
        role: this.localizeText(exp.role),
        period: this.localizeText(exp.period),
        location: this.localizeText(exp.location),
        progression: exp.progression ? this.localizeText(exp.progression) : '',
        impactDelta: exp.impactDelta
          ? {
              before: this.localizeText(exp.impactDelta.before),
              after: this.localizeText(exp.impactDelta.after)
            }
          : null,
        summary: this.localizeText(exp.summary),
        bullets: (exp.bullets && (exp.bullets[this.lang] || exp.bullets.pt)) || [],
        tools: Array.isArray(exp.tools)
          ? exp.tools
          : ((exp.tools && (exp.tools[this.lang] || exp.tools.pt)) || []),
        relatedCaseSlug: exp.relatedCaseSlug || ''
      }));
    },

    get educationList() {
      const list = (this.config.career && Array.isArray(this.config.career.education)) ? this.config.career.education : [];
      return list.map((edu) => ({
        institution: edu.institution,
        degree: this.localizeText(edu.degree),
        period: this.localizeText(edu.period)
      }));
    },

    get certificationList() {
      const list = (this.config.career && Array.isArray(this.config.career.certifications)) ? this.config.career.certifications : [];
      return list.map((cert) => ({
        name: this.localizeText(cert.name),
        issuer: this.localizeText(cert.issuer)
      }));
    },

    get contactPurposes() {
      const list = (this.config.contactOptions && Array.isArray(this.config.contactOptions.purposes))
        ? this.config.contactOptions.purposes
        : [];
      return list.map((item) => ({
        id: item.id,
        label: this.localizeText(item.label),
        subject: this.localizeText(item.subject),
        intro: this.localizeText(item.intro)
      }));
    },

    get contactAreas() {
      const list = (this.config.contactOptions && Array.isArray(this.config.contactOptions.areas))
        ? this.config.contactOptions.areas
        : [];
      return list.map((item) => ({
        id: item.id,
        label: this.localizeText(item.label)
      }));
    },

    get contactDraft() {
      const to = this.profile.email || '';
      const purpose = this.contactPurposes.find((p) => p.id === this.contactPurpose) || this.contactPurposes[0] || { label: '', subject: 'Contato', intro: '' };
      const area = this.contactAreas.find((a) => a.id === this.contactArea) || this.contactAreas[0] || { label: '' };
      const name = (this.contactName || '').trim().slice(0, 60);
      const isEn = this.lang === 'en';
      const subject = `${purpose.subject}${name ? ` (${name})` : ''}`;
      const lines = [
        isEn ? 'Hi Vinicius,' : 'Olá, Vinicius,',
        '',
        purpose.intro
      ];
      if (area.label) {
        lines.push(`${isEn ? 'Area' : 'Área'}: ${area.label}`);
      }
      lines.push(
        '',
        isEn ? 'Context / details:' : 'Contexto / detalhes:',
        '',
        isEn ? 'Best regards,' : 'Abraço,'
      );
      if (name) {
        lines.push(name);
      }
      const body = lines.join('\n');
      const fullText = `${isEn ? 'To' : 'Para'}: ${to}\n${isEn ? 'Subject' : 'Assunto'}: ${subject}\n\n${body}`;
      const mailtoHref = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return { to, subject, body, fullText, mailtoHref };
    },

    copyContactMessage() {
      const draft = this.contactDraft;
      if (!draft || !draft.fullText) return;
      this.trackEvent('copy_contact_message');
      const done = () => {
        this.messageCopied = true;
        if (this.t.announceMessageCopied) {
          this.announce(this.t.announceMessageCopied);
        }
        this.refreshIcons();
        window.setTimeout(() => {
          this.messageCopied = false;
        }, 2500);
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(draft.fullText).then(done).catch(() => this.fallbackCopy(draft.fullText, done));
      } else {
        this.fallbackCopy(draft.fullText, done);
      }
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
      const previewLabel = this.activePreview && this.activePreview.label ? this.activePreview.label : '';
      if (previewLabel && this.t.announcePreviewChanged) {
        this.announce(`${this.t.announcePreviewChanged} ${previewLabel}`);
      }
      this.trackEvent(`preview_${previewId}`);
    },

    handlePreviewTabKeydown(event, idx) {
      const total = this.currentPreviews.length;
      if (total <= 1) return;
      let nextIdx = null;
      if (event.key === 'ArrowRight') {
        nextIdx = (idx + 1) % total;
      } else if (event.key === 'ArrowLeft') {
        nextIdx = (idx - 1 + total) % total;
      } else if (event.key === 'Home') {
        nextIdx = 0;
      } else if (event.key === 'End') {
        nextIdx = total - 1;
      }
      if (nextIdx === null) return;
      event.preventDefault();
      this.selectPreview(nextIdx);
      this.$nextTick(() => {
        const nextTab = document.getElementById(`preview-tab-${nextIdx}`);
        if (nextTab && typeof nextTab.focus === 'function') {
          nextTab.focus();
        }
      });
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
      const len = this.filteredProjects.length;
      if (len === 1) {
        return this.t.catalogCountSingular || '1 case disponível';
      }
      return `${len} ${this.t.catalogCountPlural || 'cases disponíveis'}`;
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
      if (hash.toLowerCase().startsWith('#case/')) {
        let rawSlug = '';
        try {
          rawSlug = decodeURIComponent(hash.slice(6)).trim().toLowerCase();
        } catch (_) {
          rawSlug = hash.slice(6).trim().toLowerCase();
        }
        const normalizedSlug = SLUG_ALIASES[rawSlug] || rawSlug;
        const idx = this.projects.findIndex((p) => {
          const slug = (p.slug || '').toLowerCase();
          const id = (p.id || '').toLowerCase();
          return slug === normalizedSlug || id === normalizedSlug;
        });
        if (idx !== -1) {
          const matchedProject = this.projects[idx];
          const canonicalSlug = matchedProject.slug || matchedProject.id;
          const canonicalHash = `#case/${encodeURIComponent(canonicalSlug)}`;
          if (hash !== canonicalHash) {
            try {
              window.history.replaceState(null, '', window.location.pathname + window.location.search + canonicalHash);
            } catch (_) {
              // Ignore history errors in restricted contexts.
            }
          }
          this.activeProjectIndex = idx;
          this.activePreviewIndex = 0;
          this.activeCodeTabIndex = 0;
          this.currentView = 'project';
          this.isIframeLoaded = false;
          this.hasPreconnected = false;
          this.syncDocumentTitle();
          this.syncAnalyticsView();
          this.refreshIcons();
          this.observeReveals();
          return;
        }
      }
      this.currentView = 'home';
      this.isIframeLoaded = false;
      this.syncDocumentTitle();
      this.syncAnalyticsView();
      this.refreshIcons();
      this.observeReveals();
    },

    openProject(index) {
      if (index < 0 || index >= this.projects.length) return;
      const project = this.projects[index];
      this.closeMobileMenu(false);
      this.runTransition(() => {
        this.activeProjectIndex = index;
        this.activePreviewIndex = 0;
        this.activeCodeTabIndex = 0;
        this.currentView = 'project';
        this.isIframeLoaded = false;
        this.hasPreconnected = false;
        const targetHash = `#case/${encodeURIComponent(project.slug || project.id)}`;
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
        this.syncDocumentTitle();
        const prefersReduced =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        if (this.t.announceCaseOpened) {
          this.announce(`${this.t.announceCaseOpened} ${this.currentTitle}`);
        }
        this.$nextTick(() => {
          const heading = document.getElementById('active-project-heading');
          if (heading && typeof heading.focus === 'function') {
            heading.focus({ preventScroll: true });
          }
        });
        this.syncAnalyticsView();
        this.refreshIcons();
        this.observeReveals();
      });
    },

    goHome(opts = {}) {
      const options = opts && typeof opts === 'object' ? opts : {};
      this.closeMobileMenu(false);
      this.runTransition(() => {
        this.currentView = 'home';
        this.isIframeLoaded = false;
        if (window.location.hash) {
          try {
            window.history.pushState(null, '', window.location.pathname + window.location.search);
          } catch (_) {
            window.location.hash = '';
          }
        }
        this.syncDocumentTitle();
        if (!options.skipScroll) {
          const prefersReduced =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        }
        if (this.t.announceHomeReturned) {
          this.announce(this.t.announceHomeReturned);
        }
        if (!options.skipFocus) {
          this.$nextTick(() => {
            const prevIndex = this.lastFocusedCardIndex;
            this.lastFocusedCardIndex = null;
            if (typeof prevIndex === 'number') {
              const cardEl = document.getElementById(`project-card-${prevIndex}`);
              if (cardEl && cardEl.offsetParent !== null && typeof cardEl.focus === 'function') {
                cardEl.focus({ preventScroll: true });
                return;
              }
            }
            const homeHeading = document.getElementById('home-heading');
            if (homeHeading && typeof homeHeading.focus === 'function') {
              homeHeading.focus({ preventScroll: true });
            }
          });
        }
        this.syncAnalyticsView();
        this.refreshIcons();
        this.observeReveals();
      });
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
        if (this.t.announceEmailCopied) {
          this.announce(this.t.announceEmailCopied);
        }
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
      this.announce(this.theme === 'dark' ? this.t.announceThemeDark : this.t.announceThemeLight);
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
      this.announce(this.t.announceLangChanged);
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.updateContext(this.getAnalyticsContext());
      }
      this.refreshIcons();
    },

    syncDocumentLang() {
      document.documentElement.lang = this.lang === 'en' ? 'en' : 'pt-BR';
      this.syncDocumentTitle();
    },

    syncDocumentTitle() {
      const baseTitle = this.t.documentTitle || 'Portfólio BI | Habini86';
      if (this.currentView === 'project' && this.currentTitle) {
        document.title = `${this.currentTitle} | Habini86`;
      } else {
        document.title = baseTitle;
      }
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
