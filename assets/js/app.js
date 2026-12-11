document.addEventListener('alpine:init', () => {
  const LANG_STORAGE_KEY = 'habini86_bi_lang';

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

  Alpine.data('portfolioApp', () => ({
    lang: getSavedLang(),
    activeProjectIndex: 0,
    isIframeLoaded: false,
    hasPreconnected: false,

    init() {
      this.syncDocumentLang();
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
      if (!story) return { problem: '', engineering: '', impact: '', howToTest: '' };
      return story[this.lang] || story.pt || {};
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

    isValidLink(url) {
      return typeof url === 'string' && url.trim() !== '' && url.trim() !== '#';
    },

    kpiAccentClass(accent) {
      if (accent === 'sky') return 'text-sky-300';
      if (accent === 'emerald') return 'text-emerald-300';
      if (accent === 'amber') return 'text-amber-300';
      return 'text-slate-100';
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

    selectProject(index) {
      if (index === this.activeProjectIndex) return;
      if (index < 0 || index >= this.projects.length) return;
      this.activeProjectIndex = index;
      this.isIframeLoaded = false;
      this.refreshIcons();
    },

    loadIframe() {
      if (!this.currentProject || !this.currentProject.iframeUrl) return;
      this.isIframeLoaded = true;
      this.refreshIcons();
    },

    unloadIframe() {
      this.isIframeLoaded = false;
      this.refreshIcons();
    },

    toggleLang() {
      this.lang = this.lang === 'pt' ? 'en' : 'pt';
      saveLang(this.lang);
      this.syncDocumentLang();
      this.refreshIcons();
    },

    syncDocumentLang() {
      document.documentElement.lang = this.lang === 'en' ? 'en' : 'pt-BR';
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
