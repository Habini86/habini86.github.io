window.tailwind = window.tailwind || {};
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-primary)',
        surface: 'var(--bg-secondary)',
        elevated: 'var(--bg-elevated)',
        subtle: 'var(--border-subtle)',
        ink: 'var(--text-primary)',
        'ink-secondary': 'var(--text-secondary)',
        'ink-muted': 'var(--text-muted)',
        'accent-yellow': 'var(--accent-yellow)',
        'accent-amber': 'var(--accent-amber)',
        'accent-hover': 'var(--accent-hover)',
        'accent-link': 'var(--accent-link)',
        'accent-link-hover': 'var(--accent-link-hover)',
        'accent-cta': 'var(--accent-cta-bg)',
        'accent-cta-hover': 'var(--accent-cta-hover)',
        'accent-surface': 'var(--accent-surface)',
        'accent-border': 'var(--accent-border)',
        'on-yellow': 'var(--text-on-yellow)',
        'kpi-gold': 'var(--kpi-gold)',
        'semantic-success': 'var(--color-success)',
        'semantic-warning': 'var(--color-warning)',
        'semantic-error': 'var(--color-error)',
        'semantic-info': 'var(--color-info)',
        'header-bg': 'var(--header-bg)',
        'code-bg': 'var(--code-bg)'
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      }
    }
  }
};
