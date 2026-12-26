/* =========================================================================
   Asit Kumar Sarkar — Portfolio data model
   Source: Portfolio Master Evidence Dossier v1.0 (24 Dec 2026), live-page
   checks and public READMEs. Add a project or media item here; no layout
   changes are required.

   status values: live | live-limited | prototype | staging | repo-only | template
   ========================================================================= */
window.AKS = (function () {
  const LAST_CHECKED = '24 Dec 2026';

  const STATUS = {
    live:          { label: 'Live',                 tone: 'live' },
    'live-limited':{ label: 'Live · early access',   tone: 'live' },
    prototype:     { label: 'Prototype',            tone: 'warn' },
    staging:       { label: 'Staging',              tone: 'warn' },
    'repo-only':   { label: 'Repository only',      tone: 'mute' },
    template:      { label: 'Template / experiment',tone: 'mute' }
  };

  const FILTERS = [
    { id: 'all',          label: 'All work' },
    { id: 'business',     label: 'Business apps' },
    { id: 'ai',           label: 'AI & assistants' },
    { id: 'commerce',     label: 'Commerce & booking' },
    { id: 'institutional',label: 'Institutional & community' },
    { id: 'profiles',     label: 'Profiles & editorial' },
    { id: 'experiments',  label: 'Experiments & prototypes' }
  ];

  /* ---------------------------------------------------------------------- */
  const projects = [
    /* ---------------- Featured case studies ---------------- */
    {
      slug: 'soja-hisab',
      title: 'Soja Hisab',
      category: 'business',
      kicker: 'GST billing for small shops',
      status: 'live',
      featured: true,
      evidence: 'Live page + README verified',
      summary: 'Offline-first GST billing, stock and reporting app for Bengali small businesses. Runs entirely in the browser — no account, no server.',
      original: "Smart GST billing & invoicing platform for Bengali small businesses — create bills, manage customers, track products, GST calculator & reports. Free plan available. Supports Bangla, Hindi & English.",
      problem: 'Small shops and service counters in Kolkata still bill on paper or spreadsheets: GST splits (CGST / SGST / IGST), dues and stock counts are done by hand and prone to error.',
      role: ['Product design', 'Frontend development', 'QA', 'Deployment'],
      approach: 'A single-file HTML / CSS / JavaScript app that keeps every record in the browser (localStorage), so it works on a cheap laptop without internet. Multilingual interface with English, Hindi and Bengali.',
      features: ['Auto bill numbering', 'CGST / SGST / IGST calculation', 'Discounts & partial payments', 'Customer & product management', 'Stock tracking with low-stock alerts', 'Sales, collection, due & profit reports', 'WhatsApp bill / due reminders', 'UPI QR & payment setup'],
      stack: ['HTML', 'CSS', 'JavaScript', 'localStorage', 'Vercel'],
      ai: 'No AI model — deterministic GST logic.',
      live: 'https://soja-hisab.vercel.app',
      source: 'https://github.com/asitsa-dotcom/soja-hisab',
      note: 'Browser-local by design: data stays on the device, so it is not a server-backed SaaS.',
      media: []
    },
    {
      slug: 'english-shekho',
      title: 'English Shekho',
      category: 'ai',
      kicker: 'Gemini-powered English tutor',
      status: 'live-limited',
      featured: true,
      evidence: 'Live page verified',
      summary: 'Bengali-first AI English tutor: chat, grammar, pronunciation, interview practice and daily vocabulary, powered by Google Gemini.',
      original: "Free AI-powered Spoken English tutor built with Google Gemini Gems — helping Bengali speakers master conversational English.",
      problem: 'Adult learners and students in Bengal want spoken-English practice in Bengali, with corrections explained in their own language — and no one to practise with.',
      role: ['Concept & product design', 'Prompt design', 'Frontend development', 'Deployment'],
      approach: 'Each mode is a guided Gemini conversation with a role prompt (tutor, interviewer, examiner). The learner supplies their own Gemini API key in setup, with a two-hour free usage window, so model costs are not billed to the platform.',
      features: ['Chat tutor', 'Grammar correction', 'Pronunciation mode', 'Interview practice', 'Translate & vocabulary', 'Daily practice & word of the day', 'Voice selectors & auto-read'],
      stack: ['HTML', 'CSS', 'JavaScript', 'Google Gemini API', 'Vercel'],
      ai: 'Real LLM integration — Google Gemini. Model key is user-supplied.',
      live: 'https://english-shekho.vercel.app',
      source: 'https://github.com/asitsa-dotcom/english-shekho',
      media: []
    },
    {
      slug: 'bks-west-bengal',
      title: 'BKS West Bengal — People Mobilisation',
      category: 'institutional',
      kicker: 'Institutional platform',
      status: 'live',
      featured: true,
      evidence: 'Live page verified',
      summary: 'Bengali-first digital presence for Bharatiya Krishak Samaj West Bengal: organisation, leadership, district presence, initiatives and farmer-learning pathways.',
      original: "Production mobilisation / volunteer / presence surface for Bharatiya Krishak Samaj West Bengal, including voice-agent related workstreams, with production verification and test coverage.",
      problem: 'A statewide farmer organisation needed one credible bilingual place for members, volunteers and the public to find leadership, programmes and ways to participate.',
      role: ['Information architecture', 'Design', 'Development', 'Deployment'],
      approach: 'A structured, bilingual (English / Hindi / Bengali) Next.js site with district-level presence data and pathways into companion systems (SRI survey, Amul & GOBARdhan knowledge, leadership profile).',
      features: ['Organisation & state chapter', 'Leadership', 'Our Presence (district map)', 'People mobilisation', 'Initiatives', 'Media', 'Applications', 'Farmer-learning pathways'],
      stack: ['Next.js', 'TypeScript', 'Vercel'],
      ai: 'Links to the bilingual Amul & GOBARdhan information assistant (rule / knowledge-record matching, not an LLM).',
      live: 'https://bks-west-bengal-people-mobilization.vercel.app',
      source: 'https://github.com/Omnidel-ai/bks-west-bengal-website',
      note: 'The separate staging reconstruction repository is a different deliverable and is listed below.',
      media: []
    },
    {
      slug: 'karmyog-vatika',
      title: 'KarmYog Vatika — New Town',
      category: 'commerce',
      kicker: 'Commerce storefront',
      status: 'live',
      featured: true,
      evidence: 'Live page verified',
      summary: 'Storefront for plants and handcrafted planters with basket, GST invoice, Razorpay checkout and WhatsApp ordering for New Town spaces.',
      original: "Production storefront for KarmYog Vatika New Town on a custom domain — Razorpay checkout integration, legal pages, and full production deploy hygiene.",
      problem: 'A local plant business selling across several New Town residential spaces needed online ordering with proper GST invoicing without paying for a heavy e-commerce platform.',
      role: ['Design', 'Frontend development', 'Payment integration', 'Deployment'],
      approach: 'Product catalogue with care cards, basket, delivery pincode check and GST 5% calculation. Payment through Razorpay checkout, with an Order-on-WhatsApp fallback and enquiry form.',
      features: ['Product grid & care cards', 'Search & basket', 'Delivery address / pincode', 'GST 5% invoice messaging', 'Razorpay checkout', 'WhatsApp ordering', 'Enquiry form'],
      stack: ['React', 'Vercel', 'Razorpay', 'Custom domain'],
      ai: 'Product imagery and care content produced with AI-assisted tools.',
      live: 'https://newtown.vatika.ai',
      source: 'https://github.com/asitsarkar-crypto/omnidel-team-offsite-2026',
      media: []
    },
    {
      slug: 'omnidel',
      title: 'OmniDEL.ai',
      category: 'ai',
      kicker: 'AI product · customer platform',
      status: 'repo-only',
      featured: true,
      evidence: 'Repository / build evidence',
      summary: 'Customer-facing product website and a 41-screen frontend workspace for OmniDEL, an AI skills and recognition platform for artisans and traders.',
      problem: 'Traditional artisans and traders with decades of hands-on skill lack a way to have that experience recognised in a digital world.',
      role: ['Product direction', 'UX / UI design', 'Frontend engineering', 'AI media production'],
      approach: 'Two parts. (1) A Next.js customer site (Home, Products, How it works, Acharya, Pricing, Register, Login, Checkout) with a multilingual agent demo and price-catalogue integration; sign-in and live payments are not yet built. (2) An isolated React 19 + Vite design-system workspace with 41 screens (OmniMart, OmniPulse, OmniVarsity, Admin) and documented interaction and smoke tests.',
      features: ['Product & pricing pages', 'Multilingual agent demo', 'Registration flow (staged)', '41-screen UI workspace', 'AskMache assistant UI (scripted)', '30 interaction tests · 46 smoke-render cases'],
      stack: ['Next.js', 'React 19', 'Vite', 'TypeScript', 'Tailwind'],
      ai: 'AskMache is a scripted, keyword-matched assistant UI with a 550 ms delay — not an LLM. Marketing videos are AI-generated.',
      live: '',
      source: 'https://github.com/Omnidel-ai/Omnidel_Frontend',
      source2: 'https://github.com/Omnidel-ai/Omnidel-SAAS',
      note: 'Status: repository / build evidence. Payment on register is demo-only and no money moves.',
      media: ['omnidel-cinematic', 'omnidel-mahacharya', 'skill-recognition']
    },
    {
      slug: 'jyotidarshan',
      title: 'JyotiDarshan',
      category: 'business',
      kicker: 'Consumer web app',
      status: 'live',
      featured: true,
      evidence: 'Live page + README verified',
      summary: 'Multilingual Vedic astrology and numerology web app: birth chart, Vimshottari Dasha, panchanga, kundli matching and numerology.',
      original: "Full-featured Vedic astrology platform — South Indian Kundli, Vimshottari Dasha, Navamsa D9, Sade Sati, Manglik Dosha, 14-language support.",
      problem: 'Bengali, Hindi and English users wanted authentic Vedic charts explained in their own language, on mobile, without ads-heavy portals.',
      role: ['Design', 'Astrological calculation logic', 'Frontend development', 'Deployment'],
      approach: 'Pure HTML / CSS / JavaScript with client-side chart and dasha calculations, city search with latitude / longitude, and print / save-to-PDF output.',
      features: ['Janma Kundli & South Indian chart', 'Graha positions & Lagna', 'Vimshottari Dasha', 'Panchanga', 'Kundli matching (Guna Milan)', 'Numerology (Pythagorean & Chaldean)', 'English / Bengali / Hindi'],
      stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      ai: 'No AI model — astronomical / astrological calculation logic.',
      live: 'https://jyotidarshan.vercel.app',
      source: 'https://github.com/asitsa-dotcom/jyotidarshan',
      media: []
    },

    /* ---------------- Supporting & catalogue work ---------------- */
    {
      slug: 'ayushbill-pro',
      title: 'AyushBill Pro',
      category: 'business',
      kicker: 'Service-centre billing',
      status: 'live-limited',
      evidence: 'Live URL; workflow not independently reviewed',
      summary: 'Invoice-management tool for Ayushman Electronics service operations — laptop, smartphone and AMC jobs.',
      original: "Professional billing & invoice management for Ayushman Electronics service center. Streamlines daily operations.",
      stack: ['Lovable'],
      live: 'https://ayush-bill-pro.lovable.app',
      source: '',
      media: []
    },
    {
      slug: 'portfolio',
      title: 'asitsarkar.com',
      category: 'profiles',
      kicker: 'This portfolio',
      status: 'live',
      evidence: 'Live · GitHub · Vercel',
      summary: 'This site — custom domain on Vercel, deployed automatically from the GitHub repository, now rebuilt as an evidence-based case-study portfolio.',
      original: "This site — custom domain on Vercel, GitHub integration, glassmorphism UI, full mobile responsiveness.",
      stack: ['HTML', 'CSS', 'JavaScript', 'GitHub', 'Vercel'],
      live: 'https://asitsarkar.com',
      source: 'https://github.com/asitsa-dotcom/asit-portfolio',
      media: []
    },
    {
      slug: 'shakhari-durga',
      title: 'Shakhari Durga Utshob',
      category: 'institutional',
      kicker: 'Culture & community',
      status: 'live',
      evidence: 'Live page verified',
      summary: 'Bengali-first cultural website for the Sankharitola Durga Utsab: official theme songs, activities, gallery, leadership and live stream.',
      original: "Cultural community platform celebrating Bengali Durga Puja traditions — built for the Sankharitola community with event info and cultural heritage content.",
      stack: ['React', 'TypeScript', 'Lovable'],
      live: 'https://shakhari-durga-utshob.lovable.app',
      source: 'https://github.com/asitsa-dotcom/shakhari-durga-utshob',
      note: 'Built with Lovable.',
      media: []
    },
    {
      slug: 'ai-skills-club',
      title: 'AI Skills Club',
      category: 'institutional',
      kicker: 'Learning community',
      status: 'live',
      evidence: 'Live page verified',
      summary: 'Multilingual AI learning community with Learn, Badges, Announcements and Founding 9 pathways, plus enrolment.',
      original: "Public marketing and enrolment-facing site with a hero media gallery and form backend, production-deployed on Vercel.",
      stack: ['Next.js', 'Vercel'],
      live: 'https://ai-skills-club.vercel.app',
      source: '',
      note: 'The latest Vercel deployment record was blocked by team policy at last check; the public site is reachable.',
      media: []
    },
    {
      slug: 'biophilic-studio',
      title: 'Biophilic Studio',
      category: 'commerce',
      kicker: 'Studio brand & booking',
      status: 'live',
      evidence: 'Live page + README verified',
      summary: 'Podcast, video-recording and meeting studio site with services, rates, gallery and booking for the KarmYog Downtown Mall centre.',
      original: "Focused brand microsite for Biophilic Studio, linked from the Experience Centre umbrella — designed and shipped with production deploy.",
      stack: ['Static site', 'Vercel'],
      live: 'https://biophilic-studio.vercel.app',
      source: 'https://github.com/Omnidel-ai/biophilic-studio',
      media: []
    },
    {
      slug: 'vatika-coupons',
      title: 'Vatika Coupons',
      category: 'commerce',
      kicker: 'Digital coupon system',
      status: 'live-limited',
      evidence: 'Landing page verified',
      summary: 'Digital coupon download and redemption entry for KarmYog Vatika customers in English, Bengali and Hindi.',
      original: "Next.js + Supabase digital coupon system for KarmYog Vatika customers — redeem, admin-style flows and database-backed handover.",
      stack: ['Next.js', 'Supabase', 'Vercel'],
      live: 'https://vatika-coupons.vercel.app',
      source: '',
      note: 'Underlying Supabase redemption and admin flows were not independently reviewed.',
      media: []
    },
    {
      slug: 'experience-centre',
      title: 'KarmYog Experience Centre',
      category: 'commerce',
      kicker: 'Umbrella booking',
      status: 'live',
      evidence: 'Live page verified',
      summary: 'Gateway site for the Downtown Mall Experience Centre linking AI Skills Club, Biophilic Studio and Behter Life Shop, with room listing and booking entry.',
      original: "Premium booking / umbrella experience for the Downtown Mall Experience Centre, with a QR-to-book entry flow and production hosting.",
      stack: ['Next.js', 'Vercel'],
      live: 'https://karmyog-experience-centre-iota.vercel.app',
      source: '',
      media: []
    },
    {
      slug: 'krishan-bir-chaudhary',
      title: 'Krishan Bir Chaudhary — Profile',
      category: 'profiles',
      kicker: 'Leadership profile',
      status: 'live',
      evidence: 'Live page verified',
      summary: 'Editorial multi-section profile of the BKS President: biography, journey, vision, four public-work pillars, gallery, awards and contact.',
      original: "Polished leadership profile site used in organisational digital presence, with a public GitHub repo.",
      stack: ['Next.js', 'Vercel'],
      live: 'https://krishan-bir-chaudhary.vercel.app',
      source: 'https://github.com/asitsarkar-crypto/krishan-bir-chaudhary',
      media: []
    },
    {
      slug: 'plantation-drive',
      title: 'Vatika Plantation Drive',
      category: 'commerce',
      kicker: 'Field mobilisation',
      status: 'live',
      evidence: 'Deployment ready; reachability re-checked',
      summary: 'Plants-donation space-offer application with printable form, field plough photo and video gallery, and database / JSON capture.',
      stack: ['Next.js', 'Database / JSON capture'],
      live: 'https://karmyog-vatika-seven.vercel.app',
      source: 'https://github.com/asitsarkar-crypto/omnidel-team-offsite-2026',
      media: []
    },
    {
      slug: 'bks-staging',
      title: 'BKS West Bengal — Staging Reconstruction',
      category: 'experiments',
      kicker: 'Staging build',
      status: 'staging',
      evidence: 'README verified',
      summary: 'Independent Next.js reconstruction of the BKS West Bengal experience with an interactive district map and EN / HI / BN toggle. Not the production source.',
      stack: ['Next.js', 'TypeScript'],
      live: '',
      source: 'https://github.com/Omnidel-ai/bks-west-bengal-website',
      media: []
    },
    {
      slug: 'bks-amul-gobardhan',
      title: 'BKS Amul & GOBARdhan Assistant',
      category: 'ai',
      kicker: 'Knowledge assistant',
      status: 'repo-only',
      evidence: 'Source code verified',
      summary: 'Bilingual, source-aware information assistant for Amul and GOBARdhan schemes. A curated knowledge pack with trigger phrases, domain classification and priority scoring; unsupported questions are refused and redirected to official authorities.',
      stack: ['TypeScript', 'Curated knowledge JSON'],
      ai: 'Deterministic keyword / record matching with verification labels (CURRENT, SOURCE-DERIVED, PENDING SOURCE VERIFICATION, SOURCE_MISSING). No LLM call in this module.',
      live: '',
      source: 'https://github.com/Omnidel-ai/bks-west-bengal-website',
      media: []
    },
    {
      slug: 'omnidel-frontend',
      title: 'OmniDel 41-screen UI Workspace',
      category: 'experiments',
      kicker: 'Design-system prototype',
      status: 'prototype',
      evidence: 'README verified · demo data only',
      summary: 'React 19 + Vite + TypeScript product UI with 41 screens, shared components, admin descriptors, dashboards and a playground. No API, database or auth by design.',
      stack: ['React 19', 'Vite', 'TypeScript'],
      ai: 'AskMache assistant UI: keyword-matched canned replies with a 550 ms delay.',
      live: '',
      source: 'https://github.com/Omnidel-ai/Omnidel_Frontend',
      media: ['omnidel-cinematic']
    },
    {
      slug: 'omnidel-saas',
      title: 'OmniDel Customer Website',
      category: 'experiments',
      kicker: 'SaaS marketing site',
      status: 'prototype',
      evidence: 'README verified',
      summary: 'Customer-facing marketing and registration site: Home, Products, How it works, Acharya, Pricing, Register, Login and Checkout. Sign-in not built; payment on register is demo-only.',
      stack: ['Next.js', 'API proxy layer', 'Price catalogue'],
      ai: 'Multilingual agent demo; some marketing imagery and video AI-generated (Google Flow, ElevenLabs voice).',
      live: '',
      source: 'https://github.com/Omnidel-ai/Omnidel-SAAS',
      media: ['omnidel-mahacharya', 'ektu-fire-dekha']
    },
    {
      slug: 'openclaw-mission-control',
      title: 'OpenClaw Mission Control',
      category: 'experiments',
      kicker: 'Agent ops dashboard',
      status: 'template',
      evidence: 'README verified',
      summary: 'Next.js 16 dashboard template for tracking OpenClaw agent state, current tasks, task counts, costs and a missions backlog over Prisma / Postgres.',
      stack: ['Next.js 16', 'Prisma', 'PostgreSQL'],
      live: '',
      source: 'https://github.com/Omnidel-ai/openclaw-mission-control',
      note: 'No authentication layer by default; needs database and environment setup to deploy.',
      media: []
    },
    {
      slug: 'guru-purnima-event',
      title: 'Guru Purnima Event',
      category: 'institutional',
      kicker: 'Event microsite',
      status: 'live',
      evidence: 'Repository verified · URL pending',
      summary: 'Event microsite for a Guru Purnima celebration, with Vercel deployment history.',
      stack: ['Web', 'Vercel'],
      live: '',
      source: 'https://github.com/asitsarkar-crypto/guru-purnima-event',
      media: []
    },
    {
      slug: 'bks-orissa',
      title: 'BKS Odisha Chapter',
      category: 'institutional',
      kicker: 'Regional chapter',
      status: 'repo-only',
      evidence: 'README verified',
      summary: 'Sister BKS chapter site for Odisha using shared BKS brand rules with English, Hindi and Odia content.',
      stack: ['Next.js'],
      live: '',
      source: 'https://github.com/Omnidel-ai/bks-orissa',
      media: []
    },
    {
      slug: 'bks-brand-system',
      title: 'BKS Master Brand System',
      category: 'experiments',
      kicker: 'Brand system',
      status: 'prototype',
      evidence: 'README: review draft',
      summary: 'Brand archive and design-system preview: leadership, photography, asset layer and campaign previews. Marked prototype / review draft — not official, not live.',
      stack: ['Next.js'],
      live: '',
      source: 'https://github.com/Omnidel-ai/bks-brand-system-preview',
      media: []
    },
    {
      slug: 'nibedita-profile',
      title: 'Nibedita Baliarsingh Nayak — Profile',
      category: 'profiles',
      kicker: 'Public-figure profile',
      status: 'repo-only',
      evidence: 'README verified',
      summary: 'Premium single-page public profile built with Vite + React + TypeScript and EN / BN / HI language support.',
      stack: ['Vite', 'React', 'TypeScript'],
      live: '',
      source: 'https://github.com/Omnidel-ai/nibedita-nayak-profile',
      media: []
    },
    {
      slug: 'bks-durga-puja-2026',
      title: 'BKS Durga Puja 2026 Preview',
      category: 'experiments',
      kicker: 'Preview build',
      status: 'repo-only',
      evidence: 'Repository found',
      summary: 'Preview build for BKS Durga Puja 2026. Details and assets to be confirmed.',
      stack: [],
      live: '',
      source: 'https://github.com/Omnidel-ai/bks-durga-puja-2026-preview',
      media: []
    }
  ];

  /* ---------------- AI & automation map ---------------- */
  const aiSystems = [
    {
      name: 'English Shekho', kind: 'LLM application', tone: 'real',
      provider: 'Google Gemini API',
      text: 'Real model integration. Each practice mode sends a role prompt to Gemini; responses stream back into the chat. The learner supplies their own API key.'
    },
    {
      name: 'KarmYog / OmniDEL campaigns', kind: 'AI media production', tone: 'real',
      provider: 'AI image & video tools, ElevenLabs voice',
      text: 'Product imagery, posters and promotional videos produced with AI-assisted tools, then edited and assembled for the web.'
    },
    {
      name: 'BKS Amul & GOBARdhan Assistant', kind: 'Knowledge assistant', tone: 'rules',
      provider: 'Curated knowledge pack (JSON)',
      text: 'Rule and record matching with domain classification and priority scoring. Unknown questions are refused and pointed to official sources — no model call.'
    },
    {
      name: 'AskMache (OmniDel workspace)', kind: 'Assistant UI prototype', tone: 'demo',
      provider: 'Scripted demo data',
      text: 'Keyword-matched canned replies with a delay, built to test assistant interactions (suggestions, thread, composer, dock). Not a chatbot product.'
    }
  ];

  /* ---------------- Videos ---------------- */
  const videos = [
    {
      id: 'omnidel-cinematic',
      title: 'OmniDEL — Cinematic Testimonial',
      sub: '30 s · 1080×1920 · AI-assisted production',
      src: 'assets/video/asit-omnidel-cinematic-testimonial-720p.mp4',
      poster: 'assets/video/asit-omnidel-cinematic-testimonial-poster.jpg',
      cat: 'ai',
      catLabel: 'AI video creation',
      project: 'omnidel',
      alt: 'Vertical OmniDEL.ai testimonial film of a laptop technician with OmniPulse interface and MahAcharya end card'
    },
    {
      id: 'omnidel-mahacharya',
      title: 'OmniDEL — MahAcharya Hindi Review',
      sub: '33 s · 1080×1920 · AI-assisted ad',
      src: 'assets/video/omnidel-mahacharya-hindi-review-720p.mp4',
      poster: 'assets/video/omnidel-mahacharya-hindi-review-poster.jpg',
      cat: 'ai',
      catLabel: 'AI video creation',
      project: 'omnidel',
      alt: 'Vertical ad of a woman artisan carving with a screen-overlay showing the MahAcharya',
      captionBurn: true
    },
    {
      id: 'ektu-fire-dekha',
      title: 'Ektu Fire Dekha — Hindi',
      sub: '57 s · 1080×1920 · AI-assisted short',
      src: 'assets/video/ektu-fire-dekha-hindi-720p.mp4',
      poster: 'assets/video/ektu-fire-dekha-hindi-poster.jpg',
      cat: 'ai',
      catLabel: 'AI video creation',
      project: 'omnidel-saas',
      alt: 'Vertical short story of a father and son climbing to a rooftop at dusk, OmniDEL branding'
    },
    {
      id: 'my-journey',
      title: 'My Journey',
      sub: 'From hardware roots to GenAI frontiers · profile film',
      src: 'assets/video/my-journey-720p.mp4',
      poster: 'assets/video/my-journey-poster.jpg',
      cat: 'profile',
      catLabel: 'Profile film',
      project: 'portfolio',
      alt: 'Profile film of Asit Kumar Sarkar — from hardware roots to GenAI frontiers'
    }
  ];

  /* ---------------- Images (creative lab) ---------------- */
  const images = [
    { id: 'skill-recognition', src: 'assets/web/20-years-of-skill-recognition.webp', full: 'assets/img/20-years-of-skill-recognition-original.png', w: 941, h: 1672, title: '20 Years of Skill Deserves Recognition', sub: 'OmniDEL.ai campaign poster', cat: 'brand', alt: 'Poster reading 20 Years of Skill Deserves Recognition, with a technician holding a phone showing OmniDEL.ai MahAcharya' },
    { id: 'growvanta', src: 'assets/web/gallery-growvanta-brand.webp', full: 'gallery-growvanta-brand.jpg', w: 1000, h: 1000, title: 'GrowVanta — Personal Brand Identity', sub: 'Poster / brand identity', cat: 'brand', alt: 'GrowVanta brand identity poster' },
    { id: 'son-portrait', src: 'assets/web/gallery-son-portrait.webp', full: 'gallery-son-portrait.jpg', w: 750, h: 1000, title: 'Digitally Remixed Portrait — Personal Project', sub: 'Creative portrait, digitally remixed', cat: 'experiments', alt: 'Portrait photo, digitally remixed' },
    { id: 'kiya-darjeeling', src: 'assets/web/gallery-kiya-holidays-darjeeling.webp', full: 'gallery-kiya-holidays-darjeeling.jpg', w: 750, h: 1000, title: 'Kiya Holidays — Darjeeling Tour Campaign', sub: 'Travel campaign poster', cat: 'brand', alt: 'Kiya Holidays Darjeeling tour campaign poster' },
    { id: 'yoga-day', src: 'assets/web/gallery-yoga-day-bjp.webp', full: 'gallery-yoga-day-bjp.jpg', w: 800, h: 1000, title: 'International Yoga Day — BJP West Bengal', sub: 'Campaign banner', cat: 'brand', alt: 'International Yoga Day campaign banner for BJP West Bengal' },
    { id: 'kiya-odisha', src: 'assets/web/gallery-kiya-hospitality-odisha.webp', full: 'gallery-kiya-hospitality-odisha.jpg', w: 1000, h: 1000, title: 'Kiya Hospitality — Brand Creative', sub: 'Kiya Hospitality — Odisha creative', cat: 'brand', alt: 'Kiya Hospitality Odisha brand creative' }
  ];

  const imageFilters = [
    { id: 'all', label: 'Everything' },
    { id: 'brand', label: 'Brand & campaigns' },
    { id: 'experiments', label: 'Creative experiments' }
  ];

  /* ---------------- Community media ---------------- */
  const community = [
    { name: 'GrowVanta — Business Growth & AI Strategy', platform: 'Facebook Page', meta: '15 Followers · Marketing Agency', badge: 'Founder & Admin', img: 'assets/web/media-growvanta-page.webp', alt: 'GrowVanta Facebook Page managed by Asit Kumar Sarkar' },
    { name: 'Sankharitola Durgotsab Samiti', platform: 'Facebook Group', meta: '216 Members · Public Group', badge: 'Admin', img: 'assets/web/media-sankharitola-group.webp', alt: 'Sankharitola Durgotsab Samiti Facebook Group' },
    { name: 'Santosh Mitro Square', platform: 'Facebook Group', meta: '6.6K Members · Private Group', badge: 'Admin', img: 'assets/web/media-santosh-mitro-square.webp', alt: 'Santosh Mitro Square Facebook Group' },
    { name: 'Sankaritola Durgotsab Samity', platform: 'YouTube', meta: '38 Subscribers · Cultural content', badge: 'Content & Promotion', img: 'assets/web/media-youtube-channel.webp', alt: 'Sankharitola Durgotsab Samity YouTube channel', url: 'https://www.youtube.com/channel/UCwoEuWXsVSUtLaLj3nEngjA' }
  ];

  /* ---------------- Certificates (all preserved) ---------------- */
  const certificates = [
    { name: 'AI Launchpad 2026', issuer: 'Interview Kickstart · FAANG tech leaders', date: 'Mar 22, 2026', img: 'assets/web/cert-ai-launchpad-2026-interview-kickstart.webp', full: 'assets/img/cert-ai-launchpad-2026-interview-kickstart.jpg', alt: 'AI Launchpad 2026 certificate of participation — Interview Kickstart' },
    { name: 'NextGen AI Masterclass', issuer: 'NextGen · SNO1177', date: '2025', img: 'assets/web/cert-nextgen-ai-masterclass.webp', full: 'assets/img/cert-nextgen-ai-masterclass.jpg', alt: 'NextGen AI Masterclass certificate — Prepinsta / AddaEducation' },
    { name: 'Yuva AI for All', issuer: 'NASSCOM FutureSkills Prime · INDIAai', date: '17 Jan 2026', img: 'assets/web/cert-nasscom-yuva-ai-for-all.webp', full: 'assets/img/cert-nasscom-yuva-ai-for-all.jpg', alt: 'NASSCOM FutureSkills Prime Yuva AI for All certificate' },
    { name: 'Generative AI Mastermind', issuer: 'Outskill · Vaibhav Sisinty', date: '2025', img: 'assets/web/cert-outskill-genai-mastermind.webp', full: 'assets/img/cert-outskill-genai-mastermind.jpg', alt: 'Outskill Generative AI Mastermind certificate' },
    { name: 'AI Tools Workshop', issuer: 'be10x · Verified', date: 'Mar 8, 2026', img: 'assets/web/cert-be10x-ai-tools-workshop.webp', full: 'assets/img/cert-be10x-ai-tools-workshop.jpg', alt: 'be10x AI Tools Workshop certificate' },
    { name: 'Certificate of Excellence', issuer: 'Beep · Laptop & Computer Hardware Technician · 100% score', date: '100% score', img: 'assets/web/cert-beep-laptop-hardware-technician.webp', full: 'assets/img/cert-beep-laptop-hardware-technician.png', alt: 'Beep Certificate of Excellence presented to Asit Kumar Sarkar for the Laptop & Computer Hardware Technician course, scored 100%' }
  ];

  /* ---------------- Skills with proficiency labels ---------------- */
  const skills = [
    {
      group: 'Generative AI',
      items: [
        { n: 'Prompt engineering & role design', l: 'Advanced', p: 'soja-hisab' },
        { n: 'ChatGPT / Claude / Gemini', l: 'Advanced', p: 'english-shekho' },
        { n: 'AI image & video generation', l: 'Advanced', p: '' },
        { n: 'AI workflow automation', l: 'Proficient', p: 'bks-west-bengal' }
      ]
    },
    {
      group: 'Web development',
      items: [
        { n: 'Next.js / React (App Router)', l: 'Proficient', p: 'karmyog-vatika' },
        { n: 'TypeScript / JavaScript', l: 'Proficient', p: 'omnidel-frontend' },
        { n: 'Supabase (Postgres + RPC)', l: 'Working knowledge', p: 'vatika-coupons' },
        { n: 'Razorpay / payments', l: 'Proficient', p: 'karmyog-vatika' },
        { n: 'GitHub / Vercel CI deployment', l: 'Advanced', p: 'portfolio' },
        { n: 'Tailwind CSS', l: 'Proficient', p: '' }
      ]
    },
    {
      group: 'Business & sales',
      items: [
        { n: 'B2B IT sales', l: 'Expert · 20+ yrs', p: '' },
        { n: 'Digital marketing & community', l: 'Advanced · 5+ yrs', p: '' }
      ]
    }
  ];

  const proficiencyOrder = ['Expert', 'Advanced', 'Proficient', 'Working knowledge'];

  /* ---------------- Journey (from CV & existing site content) ---------------- */
  const journey = [
    { y: '2007 – 2018', t: 'Founder — A.S. Communication, West Bengal', d: 'Computer hardware, networking, mobile sales & service and electronics repair. Built a repeat client base through technical depth and service.' },
    { y: '2022', t: 'Territory Sales Manager — Yiebeal Tradex (Hyper Exchange)', d: 'B2B sales, franchise operations and revenue growth across West Bengal territories.' },
    { y: '2025 – present', t: 'Founder & Managing Director — Ayushman Electronics, Kolkata', d: 'Technology enterprise for laptop and smartphone sales, servicing and AI-based workflows; full P&L ownership.' },
    { y: '2024 – present', t: 'AI product builder', d: 'Independent design, build and deployment of live web apps across fintech, billing, edtech, community and consumer domains.' },
    { y: '2025 – 2026', t: 'GenAI certifications', d: 'be10x AI Tools Workshop, NextGen AI Masterclass, Outskill GenAI Mastermind, NASSCOM Yuva AI for All and Interview Kickstart AI Launchpad.' }
  ];

  return { LAST_CHECKED, STATUS, FILTERS, projects, aiSystems, videos, images, imageFilters, community, certificates, skills, proficiencyOrder, journey };
})();

/* Appended: verbatim existing content (preserved from the previous site) */
window.AKS.reviews = [
 {
  "q": "\"Asit da-r GenAI strategy আমার shop-er digital presence সম্পূর্ণ বদলে দিয়েছে। Facebook ads থেকে শুরু করে WhatsApp automation — সব কিছু এখন অনেক সহজ হয়ে গেছে। দারুণ কাজ!\"",
  "n": "Rajesh Mondal",
  "r": "Cloth Merchant, Gariahat",
  "i": "R"
 },
 {
  "q": "\"JyotiDarshan app টা অসাধারণ! South Indian Kundli এত সুন্দরভাবে বাংলায় দেখানো হয়েছে। আমার পরিচিত সবাইকে recommend করেছি। Asit-babu সত্যিই অনেক talented।\"",
  "n": "Sunita Devi",
  "r": "Homemaker, Shyambazar",
  "i": "S"
 },
 {
  "q": "\"Soja Hisab app দিয়ে আমার দোকানের billing এখন অনেক fast হয়ে গেছে। GST calculation automatic হয়, সব customer-এর records থাকে। Asit-da কে অনেক ধন্যবাদ এই app বানানোর জন্য।\"",
  "n": "Manoj Kumar Shaw",
  "r": "Electronics Shop Owner, Baranagar",
  "i": "M"
 },
 {
  "q": "\"English Shekho app টা আমার মেয়ের ইংরেজি শেখার জন্য অনেক help করছে। Bangla-তে correction পায় বলে সহজেই বোঝে। Asit sir-এর কাজ সত্যিই top-notch।\"",
  "n": "Priya Ghosh",
  "r": "School Teacher, Behala",
  "i": "P"
 },
 {
  "q": "\"আমার garments business-এর জন্য AI-powered content strategy তৈরি করে দিয়েছেন Asit da। Sales 30% বেড়ে গেছে মাত্র দু'মাসে। সত্যিই professional এবং result-oriented কাজ।\"",
  "n": "Arif Hussain",
  "r": "Garments Exporter, Park Street",
  "i": "A"
 },
 {
  "q": "\"Ayushman Electronics-এ laptop service নিয়েছিলাম। Asit da personally দেখেছেন, সময়মতো deliver করেছেন এবং AyushBill Pro দিয়ে digital invoice দিয়েছেন। অনেক modern এবং trustworthy।\"",
  "n": "Debashis Chakraborty",
  "r": "IT Professional, Salt Lake",
  "i": "D"
 },
 {
  "q": "\"আমাদের Durga Puja committee-র জন্য Shakhari Durga Utshob platform বানিয়ে দিয়েছেন। সব information এক জায়গায় পাওয়া যায়। এই বছর অনেক বেশি mango তোলা হয়েছে thanks to digital presence।\"",
  "n": "Biswanath Das",
  "r": "Puja Committee President, Sankharitola",
  "i": "B"
 },
 {
  "q": "\"Insurance advisory নিয়েছিলাম Asit da-র কাছ থেকে। সহজ ভাষায় সব কিছু বুঝিয়ে দিয়েছেন, সঠিক plan suggest করেছেন। এত honest এবং knowledgeable advisor পাওয়া সত্যিই ভাগ্যের।\"",
  "n": "Nilufar Khatun",
  "r": "Small Business Owner, New Market",
  "i": "N"
 },
 {
  "q": "\"GenAI course content তৈরিতে Asit-da-র Bengali prompting template অনেক কাজে লেগেছে। সত্যিকারের local বাজারের জন্য AI কিভাবে ব্যবহার করতে হয় সেটা খুব সুন্দরভাবে শিখিয়েছেন।\"",
  "n": "Tanmoy Sen",
  "r": "Digital Marketing Trainer, Kolkata",
  "i": "T"
 },
 {
  "q": "\"আমার restaurant-এর জন্য social media content strategy করে দিয়েছেন। Durga Puja special offer থেকে Eid menu — সব কিছুর জন্য perfect Bengali copy। Customer engagement দারুণভাবে বেড়েছে।\"",
  "n": "Kabir Ahmed",
  "r": "Restaurant Owner, Tollygunge",
  "i": "K"
 },
 {
  "q": "\"Asit Kumar Sarkar-er IT sales experience সত্যিই অনেক গভীর। আমার startup-এর জন্য সঠিক tech stack recommend করেছেন এবং vendor negotiation-এও সাহায্য করেছেন। Invaluable guidance।\"",
  "n": "Soumya Basu",
  "r": "Tech Startup Founder, Sector V",
  "i": "S"
 },
 {
  "q": "\"Voice-over work-এর জন্য Asit da-কে hire করেছিলাম। কণ্ঠস্বর অনেক professional এবং দারুণ। Deadline-এর আগেই deliver করেছেন। আবার collaborate করতে চাই definitely।\"",
  "n": "Mousumi Roy",
  "r": "YouTube Content Creator",
  "i": "M"
 },
 {
  "q": "\"Soja Hisab-এর GST calculator feature টা আমার কাজ অনেক সহজ করে দিয়েছে। আগে manually হিসাব করতাম, এখন সব automatic। বাংলায় সব কিছু বোঝা যায় বলে অনেক convenient।\"",
  "n": "Habib Mollah",
  "r": "Grocery Shop Owner, Jorabagan",
  "i": "H"
 },
 {
  "q": "\"আমার jewellery shop-এর জন্য AI content তৈরি করে দিয়েছেন Asit da। Poila Baishakh special collection-এর ads-এ অনেক ভালো response পেয়েছি। Bengali cultural touch আমার customers কে অনেক আকৃষ্ট করেছে।\"",
  "n": "Chameli Bose",
  "r": "Jewellery Shop Owner, Bow Bazar",
  "i": "C"
 },
 {
  "q": "\"JyotiDarshan app-এ Vimshottari Dasha calculation অনেক accurate। Professional astrologers-রাও recommend করেছেন। Interface সহজ এবং সব কিছু বাংলায় পাওয়া যায়। Asit da-কে অভিনন্দন।\"",
  "n": "Jyotsna Mukherjee",
  "r": "Astrology Enthusiast, Dumdum",
  "i": "J"
 },
 {
  "q": "\"আমাদের pharmacy-র জন্য digital marketing strategy তৈরি করেছেন। WhatsApp broadcast, Facebook page management সব কিছু এখন AI দিয়ে করা হচ্ছে। Time ও cost দুটোই save হচ্ছে।\"",
  "n": "Gautam Nandi",
  "r": "Pharmacy Owner, Kankurgachi",
  "i": "G"
 },
 {
  "q": "\"Asit Kumar Sarkar-er portfolio website design সত্যিই impressive। Space theme, glassmorphism UI — এই level-এর design সাধারণত বড় agency-তে পাওয়া যায়। তিনি নিজে একা এত সুন্দর কাজ করেছেন!\"",
  "n": "Ritu Banerjee",
  "r": "Web Designer, Howrah",
  "i": "R"
 },
 {
  "q": "\"Smartphone repair করাতে Ayushman Electronics-এ গিয়েছিলাম। Asit da personally দেখেছেন, সততার সাথে problem বলেছেন। Price reasonable এবং quality excellent। আমার পাড়ার সবাইকে recommend করি।\"",
  "n": "Indrani Paul",
  "r": "Housewife, Belgharia",
  "i": "I"
 },
 {
  "q": "\"GenAI for Bangla course-এ Asit da-র assignment materials অনেক helpful। Real business case study দিয়ে শিখিয়েছেন। আমার নিজের একটা AI content studio শুরু করার inspiration পেয়েছি এঁর কাছ থেকে।\"",
  "n": "Farhan Islam",
  "r": "Aspiring Entrepreneur, Metiabruz",
  "i": "F"
 },
 {
  "q": "\"Asit da শুধু একজন freelancer না — তিনি একজন true partner। আমার business-এর vision বোঝেন, সেই অনুযায়ী AI solution দেন। Eastern India-তে এই মানের GenAI strategist পাওয়া সত্যিই দুর্লভ।\"",
  "n": "Vikram Agarwal",
  "r": "Business Consultant, Dalhousie",
  "i": "V"
 }
];
window.AKS.services = [
 {
  "t": "GenAI Strategy & Consulting",
  "d": "AI adoption roadmaps, workflow automation, prompt engineering, and custom AI tool integration for SMBs.",
  "p": [
   "ChatGPT",
   "Gemini",
   "Claude",
   "Automation"
  ]
 },
 {
  "t": "Digital Marketing & Creatives",
  "d": "AI-generated banners, posters, promotional videos, and brand creatives with a local Bengali market edge.",
  "p": [
   "Canva AI",
   "Social Media",
   "Video Ads"
  ]
 },
 {
  "t": "AI-Powered Web Apps",
  "d": "Custom web tools using HTML, JS, and AI APIs. Billing apps, astrology tools, language tutors — live on Vercel.",
  "p": [
   "HTML/JS",
   "Vercel",
   "GitHub"
  ]
 },
 {
  "t": "Voice-Over Services",
  "d": "Professional multilingual voice-over for ads, explainer videos, audiobooks, and corporate presentations.",
  "p": [
   "Bengali",
   "Hindi",
   "English"
  ]
 },
 {
  "t": "Insurance Advisory",
  "d": "POSP-certified life & general insurance advisory helping individuals and families get the right coverage.",
  "p": [
   "Life Insurance",
   "General",
   "POSP"
  ]
 },
 {
  "t": "IT Sales & Hardware",
  "d": "B2B IT sales, computer & laptop service, AMC contracts. 20+ years of hardware expertise.",
  "p": [
   "B2B Sales",
   "Hardware",
   "AMC"
  ]
 }
];
