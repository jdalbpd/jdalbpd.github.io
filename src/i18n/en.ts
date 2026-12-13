export const en = {
  meta: {
    description:
      'Senior Product Designer working at the intersection of design systems, design engineering, and fintech.',
  },
  nav: {
    home: 'Home',
    work: 'My work',
    ideas: 'Ideas',
    about: 'About',
    contact: 'Get in touch',
    main: 'Main',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    language: 'Language',
    skip: 'Skip to content',
  },
  footer: {
    tagline: 'Senior Product Designer — Design Systems, Design Engineering, Fintech.',
    navigate: 'Navigate',
    contact: 'Contact',
    work: 'Work',
    builtWith: 'Built with',
  },
  pages: {
    home: 'Home',
    work: 'Case studies',
    ideas: 'Ideas',
    about: 'About',
    placeholder: 'TODO: copy',
  },
  home: {
    description:
      'Senior Product Designer working at the intersection of design systems, design engineering, and fintech.',
    hero: {
      availability: 'Available for design roles · 2027',
      role: 'Senior Product Designer',
      tagline: { systems: 'Systems', before: 'before', screens: 'screens' },
      chips: {
        systems: 'Design systems',
        engineering: 'Design engineering',
        fintech: 'Fintech',
      },
      skills: 'Focus areas',
      work: 'View my work',
      about: 'Discover me',
    },
    expertise: {
      title: 'Expertise',
      cards: [
        { tag: '#craft', title: 'Visual Design', text: 'System-level visual language: grids, type scales, color semantics.' },
        { tag: '#tokens', title: 'Design Tokens', text: 'Primitive-to-semantic token taxonomy built for multi-brand scale.' },
        { tag: '#a11y', title: 'Accessibility', text: 'WCAG AA/AAA by default, not retrofit. Contrast, focus, structure.' },
        { tag: '#systems', title: 'Component Systems', text: 'Governed libraries with decision logs, not ad-hoc component dumps.' },
        { tag: '#ai-assist', title: 'AI-Augmented Workflow', text: 'Claude Code, multi-agent pipelines, and AI-assisted audit tooling.' },
      ],
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Case Studies',
      text: 'Design systems are more than component libraries. They’re products that serve designers and engineers, encoding decisions and enabling scale.',
      viewAll: 'View all',
      readAll: 'Read all',
      read: 'Read the case study',
    },
    process: {
      eyebrow: 'Process',
      title: 'How I work',
      text: 'Design engineering, not just design. Every stage of the pipeline is deliberate.',
      steps: [
        { title: 'Research', text: 'Constraint mapping, user flows, competitive tokenization, accessibility audit baseline.' },
        { title: 'System', text: 'Token taxonomy first. Primitive → semantic → component-level. Documented in Style Dictionary.' },
        { title: 'Component', text: 'Governed library built on the token layer. Each component has a decision log, not just specs.' },
        { title: 'Ship', text: 'Handoff via Storybook, not PDFs. Verified in production. Regression-tested against token changes.' },
      ],
    },
    tokens: {
      eyebrow: 'Token layer',
      title: 'This site is built with tokens',
      text: 'Every color, spacing value, and radius is a named decision, not a one-off style. The token panel shows the tokens driving this page.',
      benefits: [
        'Token → component → product: every stage is traceable.',
        'No ad-hoc hex values. No magic numbers. No undocumented radii.',
        'Change a token, change the system.',
      ],
      panel: 'Token panel',
      panelNote: '— site-level tokens',
    },
  },
  caseStudies: {
    badge: { client: 'Client work', concept: 'Concept project' },
    status: { mvp: 'MVP', concept: 'Concept', prototype: 'Prototype' },
    statusLabel: 'Status',
    role: 'Role',
    tools: 'Tools',
    impact: 'Impact',
    contents: 'On this page',
    back: 'All case studies',
    englishOnly: '',
  },
  notFound: {
    title: 'Page not found',
    text: 'TODO: copy — this page does not exist.',
    back: 'Back to home',
  },
};

export type Dictionary = typeof en;
