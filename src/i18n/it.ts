import type { Dictionary } from './en';

export const it: Dictionary = {
  meta: {
    description:
      'Senior Product Designer tra design system, design engineering e fintech.',
  },
  nav: {
    home: 'Home',
    work: 'Progetti',
    ideas: 'Idee',
    about: 'Chi sono',
    contact: 'Contattami',
    main: 'Principale',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    menu: 'Menu',
    language: 'Lingua',
    skip: 'Vai al contenuto',
  },
  footer: {
    tagline: 'Senior Product Designer — Design System, Design Engineering, Fintech.',
    navigate: 'Naviga',
    contact: 'Contatti',
    work: 'Progetti',
    builtWith: 'Realizzato con',
  },
  pages: {
    home: 'Home',
    work: 'Casi studio',
    ideas: 'Idee',
    about: 'Chi sono',
    placeholder: 'TODO: copy',
  },
  home: {
    description:
      'Senior Product Designer tra design system, design engineering e fintech.',
    hero: {
      availability: 'Aperto a nuovi ruoli · 2027',
      role: 'Senior Product Designer',
      // The tagline stays in English: it is the personal motto
      tagline: { systems: 'Systems', before: 'before', screens: 'screens' },
      chips: {
        systems: 'Design system',
        engineering: 'Design engineering',
        fintech: 'Fintech',
      },
      skills: 'Aree di competenza',
      work: 'Guarda i progetti',
      about: 'Scoprimi',
    },
    expertise: {
      title: 'Competenze',
      cards: [
        { tag: '#craft', title: 'Visual Design', text: 'Linguaggio visivo di sistema: griglie, scale tipografiche, semantica del colore.' },
        { tag: '#tokens', title: 'Design Token', text: 'Tassonomia di token da primitivi a semantici, pensata per più brand.' },
        { tag: '#a11y', title: 'Accessibilità', text: 'WCAG AA/AAA di default, non a posteriori. Contrasto, focus, struttura.' },
        { tag: '#systems', title: 'Sistemi di componenti', text: 'Librerie governate con un registro delle decisioni, non raccolte improvvisate.' },
        { tag: '#ai-assist', title: 'Flusso con l’AI', text: 'Claude Code, pipeline multi-agente e strumenti di audit assistiti dall’AI.' },
      ],
    },
    work: {
      eyebrow: 'Lavori selezionati',
      title: 'Casi studio',
      text: 'I design system sono più di librerie di componenti. Sono prodotti al servizio di designer e ingegneri, che codificano decisioni e permettono di scalare.',
      viewAll: 'Vedi tutti',
      readAll: 'Leggi tutti',
      read: 'Leggi il caso studio',
    },
    process: {
      eyebrow: 'Processo',
      title: 'Come lavoro',
      text: 'Design engineering, non solo design. Ogni fase della pipeline è intenzionale.',
      steps: [
        { title: 'Ricerca', text: 'Mappa dei vincoli, flussi utente, analisi dei token della concorrenza, audit di accessibilità iniziale.' },
        { title: 'Sistema', text: 'Prima la tassonomia dei token. Primitivi → semantici → componenti. Documentata in Style Dictionary.' },
        { title: 'Componente', text: 'Libreria governata costruita sui token. Ogni componente ha un registro delle decisioni, non solo specifiche.' },
        { title: 'Rilascio', text: 'Handoff con Storybook, non con PDF. Verificato in produzione. Test di regressione sui cambi di token.' },
      ],
    },
    tokens: {
      eyebrow: 'Livello dei token',
      title: 'Questo sito è costruito con i token',
      text: 'Ogni colore, spaziatura e raggio è una decisione con un nome, non uno stile isolato. Il pannello mostra i token che guidano questa pagina.',
      benefits: [
        'Token → componente → prodotto: ogni fase è tracciabile.',
        'Nessun valore hex improvvisato. Nessun numero magico. Nessun raggio non documentato.',
        'Cambi un token, cambi il sistema.',
      ],
      panel: 'Pannello token',
      panelNote: '— token del sito',
    },
  },
  caseStudies: {
    badge: { client: 'Lavoro per cliente', concept: 'Progetto concept' },
    status: { mvp: 'MVP', concept: 'Concept', prototype: 'Prototipo' },
    statusLabel: 'Stato',
    role: 'Ruolo',
    tools: 'Strumenti',
    impact: 'Impatto',
    contents: 'In questa pagina',
    back: 'Tutti i casi studio',
    englishOnly: 'Questo contenuto è disponibile solo in inglese.',
  },
  notFound: {
    title: 'Pagina non trovata',
    text: 'TODO: copy — questa pagina non esiste.',
    back: 'Torna alla home',
  },
};
