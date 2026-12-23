import { leadAttribution } from './website-attribution.js'
import './style.css'
import './service-design.css'
import { icon } from './icons.js'
import { mountChatWidget } from './chat-widget.js'
import { smsConsentFields, mountSmsConsent } from './sms-consent.js'
import { mountOutboundTracking, trackLead } from './analytics.js'

const business = {
  phoneDisplay: '+1 (213) 214-3212',
  phoneHref: 'tel:+12132143212',
  textHref: 'sms:+12132143212',
  email: 'info@solcrestfilm.com',
  estimateFormAction: 'https://formspree.io/f/xdargbee',
  n8nWebhook: 'https://artev0906.app.n8n.cloud/webhook/solcrest-website-lead',
}

const serviceMenuItems = [
  { label: 'Solar Control', href: '/residential-window-film-los-angeles.html' },
  { label: 'Safety & Security', href: '/safety-security-window-film-los-angeles.html' },
  { label: 'Anti-Graffiti', href: '/anti-graffiti-window-film-los-angeles.html' },
  { label: 'Decorative & Privacy', href: '/decorative-privacy-window-film-los-angeles.html' },
  { label: 'Smart Film', href: '/smart-film-installation-los-angeles.html' },
  { label: 'Storefront Window Protection', href: '/storefront-window-protection-los-angeles.html' },
  { label: 'Commercial Window Film', href: '/commercial-window-film-los-angeles.html' },
]

const serviceOptions = [
  'Solar Control',
  'Safety & Security',
  'Anti-Graffiti',
  'Decorative & Privacy',
  'Smart Film',
  'Not Sure',
]

const servicePages = [
  {
    file: 'residential-window-film-los-angeles.html',
    eyebrow: 'Window Film for Homes',
    breadcrumb: 'Residential Window Film',
    title: 'Residential Window Film in Los Angeles',
    serviceType: 'Residential window film installation',
    description:
      'Window tint for your home, from a single sunny room to an entire house. Reduce heat, glare and UV exposure, or add privacy.',
    heroImage: {
      src: '/residential-hero.jpg',
      w: 1000,
      h: 1250,
      alt: 'Solar control film on floor-to-ceiling living room windows of a Los Angeles home',
    },
    problemsTitle: 'What would you like to change about your windows?',
    problems: [
      'Rooms that overheat in the afternoon',
      'TV glare and harsh light on work surfaces',
      'Too much visibility from the outside',
      'UV exposure affecting floors, furniture and finishes',
    ],
    filmTypesTitle: 'Types of residential window film we install',
    filmTypes: [
      ['Heat Control Film', 'Nano-ceramic and solar-control films that cut heat and glare while keeping rooms bright and views clear.'],
      ['Clear UV Film', 'Nearly invisible film that reduces UV exposure to help protect floors, furniture and artwork from fading.'],
      ['Daytime Privacy Film', 'Reflective films that make it hard to see in from the street during the day without blocking your view out.'],
      ['Frosted & Decorative Film', 'Frosted, gradient and patterned finishes for bathrooms, entry glass, sidelites and interior doors.', { href: '/decorative-privacy-window-film-los-angeles.html', label: 'Decorative & Privacy Film →' }],
      ['Safety Film for Doors & Ground-Floor Windows', 'Thicker film that helps hold shattered glass together on sliding doors and accessible windows.', { href: '/safety-security-window-film-los-angeles.html', label: 'Safety & Security Film →' }],
      ['Exterior Film for Difficult Glass', 'Exterior-rated films for skylights and glass that cannot be treated from the inside, where the glass type allows it.'],
    ],
    chooserTitle: 'Which residential window film is right for your home?',
    chooser: [
      ['Reduce heat while keeping natural light', 'Light nano-ceramic film'],
      ['Cut glare as much as possible', 'Darker solar-control film'],
      ['Privacy during the day', 'Reflective privacy film'],
      ['Privacy day and night', 'Frosted or decorative film'],
      ['Protect interiors from UV fading', 'Clear or lightly tinted UV film'],
      ['Add protection for doors and accessible windows', 'Safety and security film'],
    ],
    benefitsTitle: 'What changes after installation',
    benefits: [
      'More comfortable rooms',
      'Less glare on screens',
      'Reduced UV exposure',
      'Improved daytime privacy',
      'Privacy options without curtains',
      'Additional glass protection',
    ],
    projectsTitle: 'Recent Residential Window Film Projects',
    caseStudyLink: { href: '/clear-window-film-upstairs-room.html', label: 'See how clear solar-control film preserves daylight in a sun-filled upstairs room' },
    projects: [
      {
        img: '/residential-project-1.jpg',
        w: 1000,
        h: 714,
        alt: 'Protective solar control film installed on the sliding glass doors of a Los Angeles home',
        title: 'Modern Hillside Home',
        area: 'Los Angeles',
        tag: 'Heat Control + Safety Film',
        body: 'Solar-control film installed across the home, with safety film added to accessible doors and windows.',
      },
      {
        img: '/residential-project-2.jpg',
        w: 1000,
        h: 750,
        alt: 'Two rooftop skylights with sun protection film installed on a Los Angeles hillside home',
        title: 'Residential Skylight Project',
        area: 'Los Angeles',
        tag: 'Exterior Solar-Control Film',
        body: 'Exterior-rated film installed on rooftop skylights to reduce overhead heat and glare.',
      },
    ],
    projectsNote:
      'Skylight and exterior work depends on roof access, glass type and condition. We confirm what is possible, along with any limitations and warranty coverage, before work starts.',
    processTitle: 'How a residential installation works',
    processSteps: [
      ['Send photos & goals', 'Share photos, rough measurements, your ZIP code and your main concern: heat, privacy, fading or safety.'],
      ['Get a recommendation', 'We suggest specific films based on your glass type, sun exposure and the look you want.'],
      ['Clean installation', 'Most homes are completed in a few hours to one day, with furniture and floors protected.'],
      ['Curing & aftercare', 'Film fully cures over days to a few weeks; we explain what to expect and how to care for it.'],
    ],
    faqTitle: 'Residential window film questions',
    faq: [
      ['Will residential window film make my home dark?', 'Not necessarily. Some light ceramic films reduce heat and UV exposure with little darkening. Darker films cut more visible light.'],
      ['Does privacy film work at night?', 'Daytime reflective privacy film depends on it being brighter outside than inside, so its effect reverses at night with interior lights on. For privacy day and night, frosted or decorative film is the more reliable choice.'],
      ['Can window film damage dual-pane glass?', 'The wrong film on dual-pane (insulated) glass can create thermal stress. We check your glass type first and only install films rated for it, which is one of the main reasons to use a professional installer.'],
      ['What film works best for heat reduction?', 'Some lighter ceramic films reduce solar heat without much darkening. If glare is the main issue, consider a film with lower visible light transmission.'],
      ['How long does installation take?', 'Most homes take from a few hours to one day depending on the number and size of windows and access. We confirm the timeline after seeing photos and measurements.'],
      ['Can film be installed on skylights?', 'Often yes, usually with exterior-rated film. It depends on access, the glass type and its condition. We confirm what is possible, along with any limitations and warranty coverage, before work starts.'],
      ['How long does residential window film last?', 'Quality architectural films typically last 10–15+ years on interior surfaces. Exterior films have shorter lifespans, which we explain up front for skylight and exterior projects.'],
      ['Can the film be removed later?', 'Old film can often be removed and replaced. Removal depends on the glass, film and adhesive condition.'],
    ],
    areasTitle: 'Residential Window Film Service Areas',
    areasNote:
      'We serve Los Angeles and surrounding communities, including Beverly Hills, Glendale, Burbank, Woodland Hills, West Hills and Porter Ranch.',
    formIntro:
      'Send photos, approximate measurements and your ZIP code. We’ll recommend suitable options based on heat, privacy, appearance and glass type.',
    serviceOptions: [
      'Heat Control',
      'UV Protection',
      'Privacy',
      'Decorative Film',
      'Safety Film',
      'Skylight Film',
      'Not Sure',
    ],
  },
  {
    file: 'commercial-window-film-los-angeles.html',
    eyebrow: 'Commercial Window Film',
    title: 'Commercial Window Film in Los Angeles',
    serviceType: 'Commercial window film installation',
    description:
      'Window film for offices, shops, restaurants, schools, clinics and industrial buildings. Reduce heat and glare, add privacy or protect glass.',
    layout: ['problems', 'filmTypes', 'chooser', 'info', 'benefits', 'projects', 'process', 'faq', 'areas'],
    heroImage: {
      src: '/commercial-hero.jpg',
      w: 900,
      h: 675,
      alt: 'Solar control film installed on the glass frontage of a Los Angeles commercial building',
    },
    problemsTitle: 'Common reasons businesses tint their windows',
    problems: [
      'Staff working next to hot, glaring glass all day',
      'Meeting rooms and work areas that need privacy',
      'Keeping showroom windows clean and presentable',
      'Exposed ground-floor glazing and entry doors',
      'Repeated scratches or graffiti on glass',
      'Large glazed areas that are expensive to replace',
    ],
    filmTypesTitle: 'Commercial Property Types We Work With',
    filmTypes: [
      [
        'Offices',
        'Glare on screens, overheated desks near the glass, and meeting rooms that need privacy without losing daylight. Usually solar control on the perimeter, frosted or switchable film on interior partitions.',
        { href: '/decorative-privacy-window-film-los-angeles.html', label: 'Decorative & Privacy Film →' },
      ],
      [
        'Retail Stores',
        'Solar film for heat and glare near display windows. Replaceable anti-graffiti film for glass that gets scratched or tagged.',
        { href: '/storefront-window-protection-los-angeles.html', label: 'Storefront Protection →' },
      ],
      [
        'Restaurants',
        'Afternoon sun on dining areas, glare at window seats, and entry glass in constant use. Work is usually scheduled outside service hours.',
        { href: '#contact', label: 'Get a Restaurant Tint Estimate →' },
      ],
      [
        'Schools',
        'Classroom windows, corridors and entry doors may need safety film, solar film or privacy film. We can plan work around the school calendar.',
        { href: '/safety-security-window-film-los-angeles.html', label: 'Safety & Security Film →' },
      ],
      [
        'Clinics & Medical Offices',
        'Frosted and decorative film for reception areas, consultation rooms and interior glass.',
        { href: '/decorative-privacy-window-film-los-angeles.html', label: 'Decorative & Privacy Film →' },
      ],
      [
        'Warehouses & Industrial',
        'Solar film for large windows, roof glazing and attached offices. We also review any safety concerns.',
        { href: '/safety-security-window-film-los-angeles.html', label: 'Safety & Security Film →' },
      ],
    ],
    chooserTitle: 'Which film does your building need?',
    chooserHeadLeft: 'Your problem',
    chooserHeadRight: 'Where to go next',
    chooser: [
      ['Heat and glare on staff and customers', 'Solar control film'],
      ['Privacy in offices, clinics and meeting rooms', 'Decorative & privacy film'],
      ['Privacy that switches on demand', 'Smart film', '/smart-film-installation-los-angeles.html'],
      ['Broken glass and forced-entry concerns', 'Safety & security film'],
      ['Scratching and tagging on street-level glass', 'Anti-graffiti film'],
      ['Customer-facing frontage as a whole', 'Storefront protection'],
    ],
    infoBlocks: [
      {
        eyebrow: 'Scheduling',
        title: 'Working around your hours',
        intro:
          'We can work before opening, after closing or on a closed day. Tell us your operating hours so we can plan the installation.',
      },
      {
        eyebrow: 'Paperwork',
        title: 'Paperwork for business accounts',
        intro:
          'We invoice the business and can provide a W-9 on request.',
        points: [
          'An official invoice is issued to the business.',
          'A W-9 is provided on request.',
          'Scope and line items are agreed in the estimate before work starts.',
          'Check whether your lease requires landlord approval before ordering film.',
        ],
      },
      {
        eyebrow: 'Larger sites',
        title: 'Installing film in stages',
        intro:
          'For larger buildings, we can work by floor, wing or side of the building so other areas stay in use. Send photos and the approximate window count.',
      },
    ],
    benefitsEyebrow: 'Benefits',
    benefitsTitle: 'Benefits for staff and tenants',
    benefits: [
      'Improved comfort near sun-exposed glass',
      'Less glare on screens and counters',
      'Privacy without rebuilding walls',
      'Protection on accessible glass',
      'Keep existing glass where suitable',
      'Work scheduled around operations',
    ],
    projectsTitle: 'Recent Commercial Projects',
    projects: [
      {
        img: '/commercial-project-1.jpg',
        srcset: '/commercial-project-1-560.jpg 560w, /commercial-project-1.jpg 1000w',
        sizes: '(max-width: 640px) 71vw, (max-width: 900px) 85vw, 44vw',
        w: 1000,
        h: 750,
        alt: 'Solar control film installed across the windows of a two-story office building in the Los Angeles area',
        title: 'Office Building Solar Control',
        area: 'Los Angeles Area',
        tag: 'Solar Control Film',
        body: 'We removed the old film and installed new solar-control film across 930 sq. ft. of office windows in three days.',
      },
      {
        img: '/commercial-project-2.jpg',
        srcset: '/commercial-project-2-560.jpg 560w, /commercial-project-2.jpg 1000w',
        sizes: '(max-width: 640px) 71vw, (max-width: 900px) 85vw, 44vw',
        w: 1000,
        h: 752,
        alt: 'Sun protection film installed on the office windows of a Los Angeles church building',
        title: 'Church Offices',
        area: 'Los Angeles',
        tag: 'Solar Control Film',
        body: 'Sun protection film installed across the office windows to cut heat and glare in the working rooms.',
      },
    ],
    processTitle: 'How a commercial project works',
    processSteps: [
      ['Send photos and a glazing count', 'Share photos of the frontage and interior glass, rough sizes and what the building is used for.'],
      ['Site review', 'We look at glass type, sun exposure, access, and which glazing is yours versus the landlord’s.'],
      ['Match film to each area', 'We select films separately for exterior windows, partitions and entry doors.'],
      ['Schedule around operations', 'Outside trading hours where needed, and split into phases on larger sites.'],
      ['Installation, curing and paperwork', 'We install the film, explain aftercare and issue the invoice. A W-9 is available on request.'],
    ],
    faqTitle: 'Commercial window film questions',
    faq: [
      ['Can you work outside business hours?', 'Yes. Let us know your business hours. We can plan an evening, early morning or closed-day installation.'],
      ['Do you provide an invoice and W-9?', 'Yes. The estimate shows the agreed scope and line items. We invoice the business and provide a W-9 if requested.'],
      ['Do we need landlord approval?', 'Often yes. Check your lease before ordering film. We can supply details for the landlord if needed.'],
      ['Can film be installed on dual-pane commercial glass?', 'Often, but not with every film. The wrong film on insulated glass can create thermal stress, and it may affect the glazing warranty. We confirm the glass type first and use films rated for it.'],
      ['How long does a commercial installation take?', 'The number and size of panes and access determine the schedule. Send photos and a count for an estimate of the installation time.'],
      ['Can a large building be done in phases?', 'Yes. We can work by floor, wing or side of the building to keep other areas open.'],
      ['Which film is right for an office versus a storefront?', 'Offices usually combine solar control on the perimeter with frosted or switchable film on interior partitions. Storefronts may need solar control and a replaceable anti-graffiti layer on exposed glass.'],
      ['Does window film reduce cooling costs?', 'Solar-control film can reduce heat gain through the glass. Cooling savings depend on the building, air conditioning and film. We need product data and a calculation to estimate savings.'],
      ['Is the film visible from outside?', 'It depends on the film. Clear safety and UV films leave the glass looking essentially unchanged. Solar and decorative films can change how the glass looks. We show samples before you order.'],
      ['Do you work with schools and clinics?', 'Yes. We can schedule around school hours and review privacy needs for clinic reception and consultation rooms.'],
    ],
    areasTitle: 'Commercial Window Film Service Areas',
    areasNote:
      'We install commercial window film throughout Los Angeles and surrounding areas for offices, retail, restaurants, schools, clinics, and warehouse and industrial buildings.',
    formIntro:
      'Send photos of the glazing, a rough panel count and your ZIP code. Tell us the property type and your operating hours, and we will recommend a film for each area.',
    serviceOptions: [
      'Solar Control',
      'Privacy & Decorative',
      'Safety & Security',
      'Anti-Graffiti',
      'Smart Film',
      'Storefront Protection',
      'Multiple Areas',
      'Not Sure',
    ],
  },
  {
    file: 'safety-security-window-film-los-angeles.html',
    eyebrow: 'Safety & Security Film',
    title: 'Safety & Security Window Film in Los Angeles',
    serviceType: 'Safety and security window film installation',
    description:
      'Help keep broken glass together on windows and doors. A compatible security film and frame attachment system may also help delay forced entry.',
    heroImage: {
      src: '/safety-hero.jpg',
      w: 1000,
      h: 1250,
      alt: 'Safety film installed on a full-height sliding glass wall in a Los Angeles home',
    },
    problemsTitle: 'When to consider safety film',
    problems: [
      'Concern about shattered glass after impact',
      'Break-in risk at storefronts or exposed entry points',
      'Keep shattered glass together after breakage',
      'Safety film for homes and businesses',
    ],
    filmTypesTitle: 'Safety Film Thickness Options',
    filmTypes: [
      ['8 Mil Safety Film', 'Helps hold broken glass together. An option for residential doors, windows and storefronts when the film and glazing are compatible.'],
      ['12 Mil Safety Film', 'A thicker option for entry doors, storefronts and ground-floor glazing. We review the glass and frame before recommending it.'],
      ['16 Mil Safety Film', 'A heavier security film option for homes, commercial entries and storefronts. The glass, frame and any attachment system determine what the installed film can do.', { href: '/storefront-window-protection-los-angeles.html', label: 'Storefront Window Film →' }],
      ['21–24 Mil Security Film', 'Thicker security film options for projects that need added resistance. Performance depends on the product, glass, frame and attachment system, not thickness alone.'],
      ['Clear Safety Film', 'Clear options are nearly transparent and preserve the view and natural light. The exact appearance depends on the film and glass.'],
      ['Safety + Solar Control Film', 'Some security films also reduce heat and glare. We check solar and safety ratings separately.', { href: '/residential-window-film-los-angeles.html', label: 'Solar Control Film →' }],
    ],
    attachmentTitle: 'Wet Glaze Attachment System',
    attachmentIntro:
      'A compatible structural silicone attachment connects the filmed glass to its frame, helping retain the pane after breakage. Heavier film is not a substitute for an attachment system when one is specified.',
    attachmentPoints: [
      'Whether it is needed depends on the frame, the glass and the protection goal.',
      'When specified, structural silicone is typically installed on a return visit after the film has cured. Timing depends on the film thickness, weather, glass size and site conditions.',
      'The need for attachment depends on the film system and the purpose of the installation.',
      'The final decision comes after we inspect the glass and frame in person.',
    ],
    whereBestTitle: 'Where safety film works best',
    whereBest: [
      'Storefront windows',
      'Entry doors and sidelights',
      'Ground-floor residential windows',
      'Schools and offices',
      'Retail and commercial glass',
      'High-traffic interior glazing',
    ],
    doesTitle: 'Safety film performance and limitations',
    doesList: [
      'Helps hold shattered glass together after breakage',
      'A compatible security system can help delay forced entry',
      'Reduces flying shards and dangerous fallout',
      'Can be installed on suitable existing glass',
    ],
    doesNotList: [
      'Does not make glass unbreakable, bulletproof or bullet-resistant',
      'Does not guarantee that entry is impossible',
      'Does not replace an alarm, cameras or locks',
      'Results depend on the glass, the frame, the film thickness and the attachment system',
    ],
    projectsTitle: 'Recent Safety & Security Film Projects',
    caseStudyLink: { href: '/panoramic-window-film-home.html', label: 'See a real home with reflective 8-mil security film on panoramic glass' },
    projects: [
      {
        img: '/safety-project-1.jpg',
        w: 1000,
        h: 752,
        alt: 'Clear safety film installed on a residential entry door and its glass sidelights in Los Angeles',
        title: 'Residential Entry Door & Sidelights',
        area: 'Los Angeles',
        tag: 'Clear Safety Film',
        body: 'Clear safety film was installed on the door glass and both sidelights. The entry kept its clear appearance.',
      },
      {
        img: '/safety-project-2.jpg',
        w: 1000,
        h: 752,
        alt: 'Protective anti-vandal solar film installed on residential sliding glass doors in Los Angeles',
        title: 'Sliding Doors, Heat + Safety',
        area: 'Los Angeles',
        tag: 'Solar Control + Safety Film',
        body: 'Protective film on the sliding doors and solar-control film on the rest of the windows.',
      },
    ],
    processTitle: 'How a safety film installation works',
    processSteps: [
      ['Send photos & measurements', 'Share photos of the glass and frames, rough sizes and what you are protecting against: accidental breakage, storm debris or forced entry.'],
      ['Review glass, frame and risk', 'We inspect the glass and frames, including insulated units and older glazing, before selecting film.'],
      ['Select thickness and attachment', 'Choose a compatible film and frame attachment, if needed.'],
      ['Installation and curing', 'Film is installed and then cures over days to a few weeks depending on thickness and weather. Some haze during curing is normal.'],
      ['Optional structural silicone', 'When specified, structural silicone is typically installed on a return visit after the film has cured. Timing depends on the film thickness, weather, glass size and site conditions.'],
    ],
    faqTitle: 'Safety & security film questions',
    faq: [
      ['Does security film stop a break-in?', 'No. Security film helps hold broken glass together. A compatible film and frame attachment system can help delay forced entry, but it does not make glass unbreakable or replace locks and alarms.'],
      ['What thickness is best for forced-entry protection?', 'We offer 8, 12, 16 mil and thicker options. The best choice depends on the film’s tested performance, glass, frame, pane size and attachment system. We assess those before recommending a security setup.'],
      ['What is the difference between 8 mil, 12 mil and 16 mil?', 'The mil rating measures thickness. It is not a security rating. Compare the tested film system, glass, frame and attachment together.'],
      ['Does safety film need structural silicone?', 'For fragment retention alone, attachment may not be required. For security applications, follow the selected system’s specifications. Structural silicone can help retain the filmed glass in a compatible frame after breakage.'],
      ['Can safety film be installed on dual-pane glass?', 'Often yes, but not with every film. The wrong film on insulated glass can create thermal stress, so we confirm the glass type first and use films rated for it. This is one of the main reasons to have it installed professionally.'],
      ['Is security film visible?', 'Clear safety film is nearly transparent. If you want heat or glare reduction too, ask about safety films with solar control.'],
      ['How long does installation take?', 'Most homes and small storefronts take from a few hours to one day, depending on the number and size of openings and access. Thicker security films are slower to work with than standard film.'],
      ['How long does the film take to cure?', 'Installation moisture takes days to a few weeks to fully evaporate, longer for thicker films and in cooler weather. Slight haze or small water pockets during that period are normal and clear on their own.'],
      ['Can safety film also reduce heat?', 'Yes. Some safety films also provide solar control. Check each product’s safety and solar ratings.'],
      ['Does it protect against bullets?', 'No. Standard architectural safety film is not bullet-resistant glazing.'],
    ],
    areasTitle: 'Safety & Security Film Service Areas',
    areasNote:
      'We install safety and security window film throughout Los Angeles and surrounding areas for homes, storefronts, offices, schools and commercial glazing.',
    formIntro:
      'Send photos of the glass and frames, approximate measurements and your ZIP code. We’ll recommend a film thickness and let you know whether an attachment system is worth adding.',
    serviceOptions: [
      '8 Mil Safety Film',
      '12 Mil Safety Film',
      '16 Mil Safety Film',
      '21–24 Mil Security Film',
      'Clear Safety Film',
      'Safety + Solar Control Film',
      'Not Sure',
    ],
  },
  {
    file: 'anti-graffiti-window-film-los-angeles.html',
    eyebrow: 'Anti-Graffiti Film',
    breadcrumb: 'Anti-Graffiti Window Film',
    title: 'Anti-Graffiti Window Film in Los Angeles',
    serviceType: 'Anti-graffiti window film installation',
    description:
      'Protect storefront glass from scratches, tagging and costly replacement with a sacrificial anti-graffiti layer.',
    layout: ['problems', 'info', 'filmTypes', 'chooser', 'benefits', 'projects', 'process', 'faq', 'areas'],
    heroImage: {
      src: '/antigraffiti-hero.jpg',
      w: 1141,
      h: 707,
      alt: 'Combined solar control and anti-graffiti film on the glass frontage of a Los Angeles commercial storefront',
    },
    problemsTitle: 'Help protect storefront glass from surface damage',
    problems: [
      'Frequent scratches or vandalism on street-facing glass',
      'Costly replacement of damaged storefront panels',
      'Need for a sacrificial protective layer',
      'Frequent wear on commercial glass',
    ],
    infoBlocks: [
      {
        eyebrow: 'The basics',
        title: 'What Anti-Graffiti Film Is',
        intro:
          'Clear anti-graffiti film adds a replaceable layer over existing glass. If scratches or graffiti damage only the film, we can remove it and fit a fresh layer without replacing the pane.',
        points: [
          'Fits suitable existing glass without removing the pane.',
          'Clear versions leave the storefront looking unchanged.',
          'It suits storefront glass, entry doors, display windows and interior commercial glazing.',
          'It can reduce repair costs, but cannot prevent vandalism.',
        ],
        link: {
          href: '/storefront-window-protection-los-angeles.html',
          label: 'Protecting a whole frontage? See Storefront Window Film →',
        },
      },
      {
        eyebrow: 'How it works',
        title: 'When to replace anti-graffiti film',
        intro:
          'Replace the film when damage or haze affects the appearance of the window. If the pane underneath is sound, a film replacement is generally faster and less expensive than replacing the glass.',
        points: [
          'Damage is assessed on the glass and on the existing film.',
          'The old sacrificial layer is removed and the glass cleaned and prepared.',
          'Where the glass underneath is marked, polishing or restoration is considered first.',
          'A new anti-graffiti layer goes on, and edges and surface are checked.',
        ],
      },
    ],
    filmTypesTitle: '4 Mil vs 7 Mil Anti-Graffiti Film',
    filmTypes: [
      ['4 Mil Anti-Graffiti Film', 'The standard, practical option for most storefronts, doors and commercial glass. Creates a replaceable sacrificial layer that takes on scratches and surface damage.'],
      ['7 Mil Anti-Graffiti Film', 'A thicker protective layer for sites with repeated vandalism, deeper scratching or an elevated risk of damage.'],
      ['Choosing between them', '7 mil offers more material to absorb scratches than 4 mil, but neither prevents all damage. We check the existing glass before recommending a film.'],
      ['When the glass is already damaged', 'If the glass itself is scratched or etched, polishing may help. We check the damage first because deep marks may not come out completely.'],
    ],
    chooserTitle: 'Scratches, Tagging and Acid Etching',
    chooserHeadLeft: 'Type of damage',
    chooserHeadRight: 'How the film helps',
    chooser: [
      ['Key marks, tool damage and street-level abrasion', 'Lands in the sacrificial layer, not the pane'],
      ['Spray paint and marker tagging', 'Sits on the film; the layer is replaced if cleaning falls short'],
      ['Chemical etching', 'Can help protect glass; performance depends on the substance'],
      ['Hazing and general wear on the layer', 'Replaced when it becomes noticeable'],
      ['Damage that reached the glass itself', 'Polishing assessed first; some depths cannot be fully removed'],
    ],
    benefitsEyebrow: 'Benefits',
    benefitsTitle: 'Advantages of a replaceable layer',
    benefits: [
      'A replaceable layer over the glass',
      'Cheaper than replacing a panel',
      'Less downtime for the business',
      'Clear film keeps the storefront look',
      'Replaceable as often as needed',
      'Works on storefront and interior glass',
    ],
    projectsTitle: 'Recent Anti-Graffiti Film Projects',
    projects: [
      {
        img: '/antigraffiti-project-1.jpg',
        srcset: '/antigraffiti-project-1-560.jpg 560w, /antigraffiti-project-1.jpg 1000w',
        sizes: '(max-width: 640px) 71vw, (max-width: 900px) 85vw, 44vw',
        w: 1000,
        h: 752,
        alt: 'Installer squeegeeing anti-graffiti film onto commercial storefront glass in Los Angeles',
        title: 'Commercial Storefront Entry',
        area: 'Los Angeles',
        tag: 'Anti-Graffiti Film',
        body: 'A replaceable protective layer installed across street-facing entry glass to help reduce the cost of future graffiti and surface damage.',
      },
      {
        img: '/storefront-project-1.jpg',
        srcset: '/storefront-project-1-560.jpg 560w, /storefront-project-1.jpg 1000w',
        sizes: '(max-width: 640px) 71vw, (max-width: 900px) 85vw, 44vw',
        w: 1000,
        h: 752,
        alt: 'Glass polishing and anti-graffiti film installation on a retail storefront in Hollywood, Los Angeles',
        title: 'Retail Storefront Restoration',
        area: 'Hollywood',
        tag: 'Glass Polishing + Anti-Graffiti Film',
        body: 'The existing storefront glass was polished to remove surface damage, then protected with a new replaceable layer of anti-graffiti film.',
      },
    ],
    processTitle: 'Installation and replacement process',
    processSteps: [
      ['Assess the glass and existing film', 'We check whether the damage is in the old film or in the glass.'],
      ['Remove the old sacrificial layer', 'Any previous anti-graffiti film is taken off so the pane underneath can be seen and worked on.'],
      ['Clean and prepare the glass', 'The surface is cleaned down so the new layer bonds properly and no debris is trapped underneath.'],
      ['Polish or restore where needed', 'If the glass is marked or etched, we assess polishing first. Some deeper damage cannot be fully removed, and we tell you before starting.'],
      ['Install the new anti-graffiti film', 'The 4 mil or 7 mil layer is fitted to each pane, chosen for how exposed the glass is and how it has been damaged before.'],
      ['Check edges and surface', 'Edges and the finished surface are checked so the layer sits cleanly and can be removed again later.'],
    ],
    faqTitle: 'Anti-graffiti film questions',
    faq: [
      ['Does anti-graffiti film prevent vandalism?', 'No. If the damage stays in the film, you can replace that layer rather than the window.'],
      ['What is the difference between 4 mil and 7 mil?', '4 mil is the standard, practical option for most storefronts, doors and commercial glass. 7 mil is a thicker protective layer for sites with repeated vandalism, deeper scratching or elevated risk. The final choice depends on the site and the condition of the glass.'],
      ['Does 7 mil stop deep scratches completely?', 'No. 7 mil adds thickness, but deep scratches can still damage the glass.'],
      ['Does it protect against acid etching?', 'It can protect against some chemical damage. Results depend on the product and exposure. No film is a guarantee against all chemicals.'],
      ['Can the film be replaced without replacing the glass?', 'Yes, if the glass underneath is undamaged. We remove the old film, clean the glass and install new film.'],
      ['How often does the film need replacing?', 'There is no fixed schedule. Replace it when scratches, graffiti or haze become noticeable.'],
      ['What if the glass underneath is already damaged?', 'We assess polishing or restoration before installing new film. Some deep scratches and etching cannot be removed completely.'],
      ['Can anti-graffiti film be combined with solar-control film?', 'Yes. On some commercial storefronts, solar-control film and anti-graffiti film can be used as a combined system to address heat, glare and surface damage. The correct film order and compatibility depend on the glass, film products and installation conditions, so the system is confirmed after the glass is reviewed.'],
      ['Is anti-graffiti film visible?', 'Clear film is difficult to notice in most installations. Edges and reflections may be visible in certain lighting.'],
      ['How long does installation take?', 'Many storefront installations can be completed within one day, depending on the number and size of panels, access and whether removal or polishing is required. We confirm the timeline once we have seen photos and a panel count.'],
      ['Can it be installed outside business hours?', 'Yes, and it is a common request for retail and restaurants. Tell us your trading hours when you send photos and we will schedule around them.'],
    ],
    areasTitle: 'Anti-Graffiti Film Service Areas',
    areasNote:
      'We install anti-graffiti window film throughout Los Angeles and surrounding areas for retail storefronts, restaurants, offices, commercial entries and interior glass.',
    formIntro:
      'Send photos of the glass, panel count, approximate measurements and your ZIP code. We’ll confirm whether polishing is needed and recommend a film thickness.',
    serviceOptions: [
      '4 Mil Anti-Graffiti Film',
      '7 Mil Anti-Graffiti Film',
      'Glass Polishing + Anti-Graffiti Film',
      'Replace Damaged Anti-Graffiti Film',
      'Not Sure',
    ],
  },
  {
    file: 'decorative-privacy-window-film-los-angeles.html',
    eyebrow: 'Decorative & Privacy Film',
    breadcrumb: 'Privacy & Decorative Window Film',
    title: 'Privacy & Decorative Window Film in Los Angeles',
    serviceType: 'Privacy and decorative window film installation',
    description:
      'Frosted, blackout, gradient and custom decorative films for offices, bathrooms, conference rooms, entry glass and interior partitions.',
    heroImage: {
      src: '/decorative-hero.jpg',
      w: 900,
      h: 1342,
      alt: 'Frosted privacy film installed on a floor-to-ceiling office glass partition in Los Angeles',
    },
    problemsTitle: 'Privacy options for glass doors and partitions',
    problems: [
      'Bathrooms and entries that need privacy',
      'Conference rooms and offices with exposed glass',
      'A more private living space',
      'Custom patterns or business logos on glass',
    ],
    filmTypesTitle: 'Types of Decorative & Privacy Film',
    filmTypes: [
      ['Frosted Privacy Film', 'An etched-glass look that obscures the view while letting daylight through. Silhouettes may be visible, depending on the film and lighting.'],
      ['Blackout Film', 'Opaque film for maximum privacy and light blocking. Check the specific product for light transmission.'],
      ['Whiteout Film', 'White privacy film for screening storage, equipment and work areas. Light transmission varies by product.'],
      ['Gradient Film', 'A graded fade from frosted to clear, used to cover sightlines at seated height while leaving the upper glass open.'],
      ['Patterned Decorative Film', 'Bands, geometric patterns and textured finishes that add design to plain glass and mark it as visible.'],
      ['Custom Printed / Branded Film', 'Cut logos, lettering and printed graphics applied to glass for storefronts, offices and interior branding.', { href: '/storefront-window-protection-los-angeles.html', label: 'Storefront Window Film →' }],
      ['Switchable Smart Film', 'Where the glass only needs privacy part of the time, a switchable panel changes between transparent and private on demand instead of frosting the glass permanently.', { href: '/smart-film-installation-los-angeles.html', label: 'Smart Film & Switchable Privacy →' }],
    ],
    whereBestTitle: 'Where decorative and privacy film works best',
    whereBest: [
      'Bathrooms and shower glass',
      'Office partitions',
      'Conference rooms',
      'Entry doors and sidelights',
      'Medical and professional offices',
      'Storefront branding',
      'Interior glass walls',
    ],
    benefitsTitle: 'Privacy and appearance',
    benefits: [
      'Privacy without losing daylight',
      'No curtains, blinds or hardware',
      'More cost-effective than replacing glass',
      'Defines and zones open spaces',
      'Makes clear glass visible and safer',
      'Removable and replaceable later',
    ],
    projectsTitle: 'Recent Decorative & Privacy Film Projects',
    projects: [
      {
        img: '/decorative-project-1.jpg',
        w: 1000,
        h: 752,
        alt: 'Blackout film installed on a full-height interior glass wall in a Los Angeles studio space',
        title: 'Studio Glass Wall',
        area: 'Los Angeles',
        tag: 'Blackout Film',
        body: 'Opaque black film applied across a full-height glass wall to block light and separate the room without building a partition.',
      },
      {
        img: '/decorative-project-2.jpg',
        w: 1000,
        h: 752,
        alt: 'White opaque privacy film installed on glass panels at a Los Angeles tennis club',
        title: 'Tennis Club Service Area Screening',
        area: 'Los Angeles',
        tag: 'Whiteout Privacy Film',
        body: 'White opaque film installed on glass panels to conceal the service area while maintaining a clean appearance from the court.',
      },
    ],
    processTitle: 'How a decorative film installation works',
    processSteps: [
      ['Send photos & goals', 'Share photos of the glass, rough measurements and what you need: privacy, blackout, branding or a design finish.'],
      ['Pick the finish', 'We show samples so you can compare frosted, whiteout, gradient and patterned options against your glass and lighting.'],
      ['Template & cut', 'Panels are measured and cut to fit each pane, including any logos, bands or custom patterns.'],
      ['Clean installation', 'Glass is cleaned and the film applied wet, then squeegeed out. Most interior jobs finish within a day.'],
    ],
    faqTitle: 'Decorative & privacy film questions',
    faq: [
      ['Does frosted privacy film work at night?', 'Frosted film obscures the view day and night, although silhouettes can remain visible when someone is close to the glass or backlit.'],
      ['Will frosted film make the room dark?', 'Frosted film lets in diffused light. For a darker room, ask about blackout film and compare its actual light transmission. Whiteout film is not always a complete blackout.'],
      ['Can I still see out through decorative film?', 'Frosted, whiteout and blackout films obscure the view in both directions. Gradient film leaves part of the glass clear.'],
      ['Can you cut a logo or custom design into the film?', 'Yes. Logos, lettering, bands and patterns can be cut from frosted or colored film, and full-color graphics can be printed. Send artwork and we will confirm what works at your glass size.'],
      ['Can decorative film go on shower glass?', 'Yes, and it is a common request. We use films suited to wet areas and apply them to the dry outer face of the glass where the layout allows.'],
      ['Is it cheaper than replacing the glass with frosted glass?', 'Often, yes. If the existing glass is suitable, it can stay in place during installation.'],
      ['How long does decorative film last?', 'Interior decorative films typically last many years, since they are not exposed to weather or direct sun the way exterior applications are. We confirm the manufacturer warranty for the specific film used.'],
      ['Can the film be removed or changed later?', 'Many decorative films are removable. Removal depends on the product, adhesive and glass surface.'],
    ],
    areasTitle: 'Decorative & Privacy Film Service Areas',
    areasNote:
      'We install decorative and privacy window film throughout Los Angeles and surrounding areas for homes, offices, clinics, retail spaces and interior glass partitions.',
    formIntro:
      'Send photos of the glass, approximate measurements and your ZIP code. We’ll recommend suitable finishes and show samples before anything is ordered.',
    serviceOptions: [
      'Frosted Privacy Film',
      'Blackout Film',
      'Whiteout Film',
      'Gradient Film',
      'Patterned Decorative Film',
      'Custom Printed / Branded Film',
      'Not Sure',
    ],
  },
  {
    file: 'smart-film-installation-los-angeles.html',
    eyebrow: 'Smart Film',
    breadcrumb: 'Smart Film & Switchable Privacy',
    title: 'Smart Film & Switchable Privacy Film in Los Angeles',
    serviceType: 'Smart film and switchable privacy film installation',
    description:
      'Switchable privacy film for offices, meeting rooms, clinics and homes. Use a switch or controller to change the glass between a clearer and frosted appearance.',
    // Real projects are not published yet; the section returns once we have
    // confirmed photos of a job in both transparent and private modes. Until
    // then the hero photo is a demonstration of the system, and the modes
    // section is a drawn diagram — neither is presented as a project of ours.
    layout: [
      'problems',
      'info:0',
      'modes',
      'filmTypes',
      'chooser',
      'solutions',
      'info:1',
      'info:2',
      'info:3',
      'info:4',
      'doesDoesNot',
      'benefits',
      'process',
      'faq',
      'areas',
    ],
    heroImage: {
      src: '/card-smartfilm.jpg',
      srcset: '/card-smartfilm-560.jpg 560w, /card-smartfilm.jpg 900w',
      sizes: '(max-width: 900px) 92vw, 37vw',
      w: 900,
      h: 600,
      alt: 'Illustration of switchable smart film on an office conference room partition, shown in transparent and private modes',
    },
    modes: {
      eyebrow: 'How it looks',
      title: 'Transparent Mode and Private Mode',
      desktop: { src: '/smartfilm-modes.svg', w: 1000, h: 560 },
      mobile: { src: '/smartfilm-modes-mobile.svg', w: 600, h: 1120 },
      alt: 'Diagram of one glazed partition drawn in transparent mode and in private mode, with a single ON/OFF switch between the two states',
      note: 'Illustration. Final appearance depends on the film, glass and lighting.',
    },
    problemsTitle: 'Privacy only when you need it',
    problems: [
      'Meeting rooms that sometimes need privacy',
      'Consult rooms that need privacy without losing daylight',
      'Glass walls where frosted film would make the change permanent',
      'Glass partitions where blinds are not practical',
      'Rooms that switch between open and private use',
    ],
    infoBlocks: [
      {
        eyebrow: 'The basics',
        title: 'Transparent and Private Modes',
        intro:
          'Standard PDLC is usually frosted without power and clearer when switched on. Reverse systems can work the other way around.',
        points: [
          'Private mode lets light through and obscures the view. It does not black out the room.',
          'In transparent mode the glass returns to a clear or near-clear view, depending on the film system.',
          'Switching is immediate and can be repeated as often as the room needs.',
          'Choose which appearance the glass should have when the power is off.',
        ],
      },
      {
        eyebrow: 'Power',
        title: 'Transformer, Controller and Power Supply',
        intro:
          'Smart film requires a compatible power supply and control. We plan the wiring and equipment locations before ordering film.',
        points: [
          'The equipment location must work with the wiring for each panel.',
          'Choose an accessible location for the power supply and controller that suits the cable route.',
          'Confirm how the film will be switched.',
          'Equipment positions and cable routing are confirmed before material is ordered.',
        ],
      },
      {
        eyebrow: 'Electrical',
        title: 'Wiring and Electrical Work',
        intro:
          'Confirm the cable route, power supply location and who handles the electrical connection before installation.',
        points: [
          'New construction and remodels may make it easier to conceal wiring before walls and ceilings are closed.',
          'On existing partitions, we review the cable path to the glass edge to minimize visible wiring.',
          'Electrical connection may need to be completed or coordinated with a qualified electrician, depending on the project.',
          'Electrical work is estimated separately from the film and its installation.',
        ],
      },
      {
        eyebrow: 'Limitations',
        title: 'Glass and Installation Limitations',
        intro:
          'We check panel size, seams, glass compatibility and installation conditions before ordering smart film.',
        points: [
          'Wide glass may need a seam. We confirm its location before ordering.',
          'The glass has to be clean, flat and in sound condition, which is checked before anything is ordered.',
          'The electrical connection sits at the edge of the film, so the frame or mullion has to be able to conceal it.',
          'Fixed frosted film is another option if the room is not suitable for smart film.',
        ],
        link: {
          href: '/decorative-privacy-window-film-los-angeles.html',
          label: 'Permanent privacy instead? See Decorative & Privacy Film →',
        },
      },
      {
        eyebrow: 'Cost',
        title: 'What Smart Film Costs',
        intro:
          'Smart film installation starts from $60 per sq ft. Electrical work is not included.',
        points: [
          'The final cost depends on the panel sizes, the system selected, the number of panels, the control method and the electrical work involved.',
          'Electrical work is quoted separately based on the site.',
          'We confirm the figure for a specific project after seeing photos and panel sizes.',
        ],
      },
    ],
    filmTypesTitle: 'Standard and Reverse Switchable Systems',
    filmTypes: [
      [
        'Standard PDLC Film',
        'Usually frosted with the power off and clearer with the power on.',
      ],
      [
        'Reverse Switchable Film',
        'Usually clearer with the power off and frosted when powered.',
      ],
      [
        'Choosing between them',
        'Decide whether you want the glass frosted or clear during a power outage, then select the system.',
      ],
      [
        'What both have in common',
        'Both require power and controls. Their unpowered appearance is different.',
      ],
    ],
    chooserTitle: 'Which operating sequence fits the space',
    chooserHeadLeft: 'How the space is used',
    chooserHeadRight: 'Usual system',
    chooser: [
      ['Open most of the day, private occasionally', 'Reverse switchable'],
      ['Private most of the time, opened when needed', 'Standard PDLC'],
      ['Glass should stay clear if the power is off', 'Reverse switchable'],
      ['Glass should stay private if the power is off', 'Standard PDLC'],
      ['Bathroom, ensuite or permanently private glass', 'Standard PDLC'],
      ['Not sure which state should be the default', 'Decided from how the room is used'],
    ],
    solutionsTitle: 'Smart film for offices and homes',
    solutions: [
      [
        'Offices',
        'Switch privacy on for calls or meetings using existing glass partitions.',
      ],
      [
        'Conference Rooms',
        'Keep the room open when not in use, and switch to the frosted setting for meetings or presentations.',
      ],
      [
        'Clinics and Medical Offices',
        'Consult rooms and interior windows that need privacy at selected times.',
      ],
      [
        'Residential',
        'Interior glass in homes, including partitions and suitable dry-area bathroom glazing. Compatibility and exposure to moisture must be checked.',
      ],
    ],
    doesTitle: 'Smart film features and limitations',
    doesList: [
      'Switches between transparent and private modes on demand',
      'Keeps daylight in the room in both modes',
      'Can replace some blinds or fixed frosting for visual privacy',
      'Leaves the existing glass and layout in place',
    ],
    doesNotList: [
      'Private mode lets light through; it is not blackout film',
      'Does not operate without power and a working control system',
      'Is not a solar-control or heat-rejection product on its own',
      'Does not add sound insulation between rooms',
      'Does not change its default state after the system is selected',
    ],
    benefitsEyebrow: 'Benefits',
    benefitsTitle: 'What switchable film adds',
    benefits: [
      'Privacy on demand',
      'Daylight kept in both modes',
      'No separate blinds or curtains needed for suitable applications',
      'Existing glass and layout unchanged',
      'Fits suitable existing glass',
      'Switch the appearance as needed',
    ],
    processTitle: 'How a smart film project works',
    processSteps: [
      ['Send photos, sizes and how the room is used', 'Send a photo, panel widths and heights, and how you plan to use the room.'],
      ['Choose the system and operating sequence', 'Standard PDLC or a reverse configuration, based on which state the glass should hold by default and what should happen if power is interrupted.'],
      ['Plan power and controls', 'Equipment locations, cable routing and the control method for the room are agreed before anything is ordered.'],
      ['Arrange the electrical connection', 'Electrical connection may need to be completed or coordinated with a qualified electrician, depending on the project. It is estimated separately from the film.'],
      ['Order the film', 'Smart film is made to the panel sizes for the project, so it is ordered for the job rather than taken from stock.'],
      ['Installation and handover', 'Panels are installed, connected and checked in both modes, and the controls are handed over with care instructions.'],
    ],
    faqTitle: 'Smart film questions',
    faq: [
      ['How does smart film switch between transparent and private?', 'Standard PDLC is usually frosted without power and clearer when switched on. Reverse systems can work the other way around. The switch itself is immediate and can be repeated as often as the room needs.'],
      ['What is the difference between standard PDLC and reverse switchable film?', 'Standard PDLC is usually frosted when the power is off. Reverse film typically stays clearer when off. Confirm the operating states of the selected film.'],
      ['What happens if the power goes out?', 'It returns to its usual unpowered appearance. Standard PDLC is typically frosted; reverse film can be clear.'],
      ['Does private mode make the room dark?', 'No. The frosted setting lets light through. If you need a dark room, choose suitable blackout film instead.'],
      ['Can smart film be installed on existing glass?', 'Often, yes. We check the glass, panel size, wiring path and moisture exposure against the selected system before ordering.'],
      ['Is smart film a heat or glare product?', 'Standard smart film is designed for privacy, not heat control. If heat or glare is the main issue, compare solar-control products and their ratings.'],
      ['Where is smart film normally used?', 'Offices, meeting rooms, consultation rooms and suitable interior glass in homes.'],
      ['How much does smart film cost?', 'Smart film installation starts from $60 per sq ft. Electrical work is not included. The final cost depends on the panel sizes, the system selected, the number of panels, the control method and the electrical work involved, so we confirm the figure after seeing photos and sizes.'],
      ['Do I need an electrician?', 'A qualified electrician may be needed for the power connection. We confirm the equipment location and cable path before installation.'],
    ],
    areasTitle: 'Smart Film Service Areas',
    areasNote:
      'We install smart film throughout Los Angeles and surrounding areas for offices, conference rooms, clinics, medical offices and homes.',
    formIntro:
      'Send photos of the glass or partition, rough sizes per panel and your ZIP code. Tell us how the room is used and we’ll recommend an operating sequence and confirm what the power and control side involves.',
    serviceOptions: [
      'Office / Conference Room',
      'Clinic or Medical Office',
      'Residential',
      'Standard PDLC',
      'Reverse Switchable',
      'Repair or Replace Existing Smart Film',
      'Not Sure',
    ],
  },
  {
    file: 'storefront-window-protection-los-angeles.html',
    eyebrow: 'Storefront Window Protection',
    breadcrumb: 'Storefront Window Film',
    title: 'Storefront Window Film & Protection in Los Angeles',
    serviceType: 'Storefront window film installation',
    description:
      'Anti-graffiti, solar-control and safety film solutions for storefront glass, entry doors and customer-facing commercial spaces.',
    layout: ['problems', 'filmTypes', 'chooser', 'info', 'benefits', 'projects', 'process', 'faq', 'areas'],
    heroImage: {
      src: '/storefront-hero.jpg',
      w: 1000,
      h: 1250,
      alt: 'Solar control film installed on the storefront glass of a Los Angeles retail business',
    },
    problemsTitle: 'Protect the glass and keep your storefront visible',
    problems: [
      'Scratches, vandalism or graffiti on exterior glass',
      'Heat and glare in customer-facing spaces',
      'Security concerns on exposed entry glass',
      'A uniform appearance across the storefront',
    ],
    filmTypesTitle: 'Storefront Film Solutions',
    filmTypes: [
      ['Anti-Graffiti Film', 'A replaceable layer that can help protect storefront glass from surface damage and graffiti.', { href: '/anti-graffiti-window-film-los-angeles.html', label: 'Anti-Graffiti Window Film →' }],
      ['Solar Control Film', 'Reduces heat and glare in customer-facing spaces while helping protect displays and interior finishes.'],
      ['Safety & Security Film', 'Helps hold broken glass together. A compatible security system may also help delay forced entry.', { href: '/safety-security-window-film-los-angeles.html', label: 'Safety & Security Film →' }],
      ['Clear UV Film', 'Provides nearly invisible UV protection for merchandise, displays and interior finishes.'],
      ['Decorative & Branded Film', 'Adds privacy, logos, patterns or visual separation to storefront and interior commercial glass.', { href: '/decorative-privacy-window-film-los-angeles.html', label: 'Decorative & Privacy Film →' }],
      ['Combined Film Options', 'Where compatible, choose films for more than one need: heat, glass safety or surface protection.'],
    ],
    chooserTitle: 'Choose a Storefront Film by Goal',
    chooser: [
      ['Protect against scratches and vandalism', 'Anti-graffiti film'],
      ['Reduce heat and glare', 'Solar-control film'],
      ['Delay forced-entry attempts', 'Safety & security film'],
      ['Protect merchandise from UV', 'Clear UV film'],
      ['Add privacy or branding', 'Decorative or branded film'],
      ['Address multiple issues', 'Combined film package'],
    ],
    infoBlocks: [
      {
        eyebrow: 'Vandalism',
        title: 'Anti-Graffiti Film for Storefront Glass',
        intro:
          'If scratches or graffiti damage only the anti-graffiti layer, we can replace it without changing the glass. That is generally faster and less costly than replacing the pane.',
        points: [
          '4 mil is a practical standard option for everyday storefront exposure.',
          '7 mil provides more material thickness and is generally preferred where deeper scratches or heavier damage are a concern.',
          'It can reduce repair costs and downtime; it cannot prevent vandalism.',
          'Final suitability depends on the glass condition, access and the goals for the project.',
        ],
      },
      {
        eyebrow: 'Security',
        title: 'Storefront Safety Film',
        intro:
          'Safety film helps keep broken glass together. A compatible security film and attachment system can also help delay forced entry. We offer 8, 12, 16 mil and thicker options; the correct selection depends on the glass, frame and tested system.',
        link: {
          href: '/safety-security-window-film-los-angeles.html',
          label: 'See the full Safety & Security Film page →',
        },
      },
      {
        eyebrow: 'Comfort',
        title: 'Solar Control for Storefronts',
        intro:
          'Use solar-control film where counters, workstations or merchandise receive direct sun.',
        points: [
          'Reduces heat build-up in customer-facing space.',
          'Reduces glare on displays, screens and counters.',
          'Improves day-to-day comfort for staff and visitors.',
          'Helps protect merchandise and interior finishes from UV exposure.',
          'Keeps visibility through the storefront, depending on the film selected.',
        ],
      },
    ],
    benefitsTitle: 'Benefits for your storefront',
    benefits: [
      'Lower glass-replacement risk',
      'Easier removal of vandalism damage',
      'Improved staff and customer comfort',
      'Potential delay of forced entry with a compatible system',
      'Cleaner storefront appearance',
      'Different films for displays, doors and interior glass',
    ],
    projectsTitle: 'Recent Storefront Protection Projects',
    projects: [
      {
        img: '/storefront-project-1.jpg',
        w: 1000,
        h: 752,
        srcset: '/storefront-project-1-560.jpg 560w, /storefront-project-1.jpg 1000w',
        sizes: '(max-width: 640px) 71vw, (max-width: 900px) 85vw, 44vw',
        alt: 'Glass polishing and anti-graffiti film installation on a retail storefront in Hollywood, Los Angeles',
        title: 'Retail Storefront Protection',
        area: 'Hollywood',
        tag: 'Glass Polishing + Anti-Graffiti Film',
        body: 'The existing storefront glass was polished to remove surface damage, then protected with a new replaceable layer of anti-graffiti film.',
      },
      {
        img: '/storefront-project-2.jpg',
        w: 1000,
        h: 752,
        srcset: '/storefront-project-2-560.jpg 560w, /storefront-project-2.jpg 1000w',
        sizes: '(max-width: 640px) 71vw, (max-width: 900px) 85vw, 44vw',
        alt: 'Dark solar control film installed across the storefront glass of a Los Angeles commercial unit',
        title: 'Commercial Storefront Tint',
        area: 'Los Angeles',
        tag: 'Black Solar-Control Film',
        body: 'Dark solar-control film installed across the full storefront glazing to cut heat and glare and give the frontage a clean, uniform look from the street.',
      },
    ],
    processTitle: 'How a storefront project works',
    processSteps: [
      ['Send photos and rough measurements', 'Share photos of the storefront, panel count, approximate sizes and the problems you want to solve.'],
      ['Review glass and exposure', 'We review the glass type, existing damage, sun exposure, access and security concerns.'],
      ['Select the film system', 'Choose anti-graffiti, solar-control, safety film or a compatible combined approach.'],
      ['Professional installation', 'The glass is prepared and the selected film is installed with attention to storefront access and business operations.'],
      ['Future replacement or aftercare', 'Sacrificial anti-graffiti film can be replaced later if damaged, while other films receive care and curing instructions.'],
    ],
    faqTitle: 'Storefront window film questions',
    faq: [
      ['What is the best film for storefront vandalism?', 'Anti-graffiti film adds a replaceable layer. If the damage stays on the film, you can replace that layer instead of the glass.'],
      ['What is the difference between 4 mil and 7 mil anti-graffiti film?', 'Material thickness. 4 mil is a practical standard for everyday storefront exposure, while 7 mil gives more material to absorb deeper scratches and heavier damage. Which one suits a given storefront depends on how exposed the glass is and how often it has been hit before.'],
      ['Can anti-graffiti film be replaced without replacing the glass?', 'Yes, if the glass underneath is sound. Scratches or damage in the glass itself require a separate assessment.'],
      ['Can storefront film reduce heat and glare?', 'Yes. Solar-control film reduces heat build-up and glare in the customer-facing space and helps limit UV exposure to merchandise and finishes. How much depends on the specific film selected and the glass it goes on, so we confirm the product before quoting numbers.'],
      ['Can solar-control and safety film be combined?', 'Often yes. Some films offer both safety and solar control. Any layered system needs a compatibility check to avoid thermal stress.'],
      ['Does security film stop a break-in?', 'No. It helps hold broken glass together, and a compatible security system may help delay forced entry. Standard architectural film is not bullet-resistant.'],
      ['Is storefront film visible?', 'It depends on the film. Clear safety and clear UV films are close to invisible and leave the storefront looking unchanged. Solar-control and decorative films are visible by design, since the tint or finish is doing the work.'],
      ['How long does storefront installation take?', 'Many storefronts are completed within a day, depending on the number and size of panels, the film type and access. Thicker security films are slower to work with. We confirm the timeline once we have seen photos and panel counts.'],
      ['Can installation be completed outside business hours?', 'Yes. We can plan early morning or evening installation around your business hours.'],
      ['How long does storefront film last?', 'It varies by product, how exposed the glass is, whether the film is interior or exterior and how it is maintained. Anti-graffiti film is intended to be replaced periodically by design. We confirm the manufacturer warranty for the specific film used on your project.'],
    ],
    areasTitle: 'Storefront Window Film Service Areas',
    areasNote:
      'We install storefront window film throughout Los Angeles and surrounding areas for retail stores, offices, restaurants, commercial entries and customer-facing glass.',
    formIntro:
      'Send photos of the storefront, panel count, approximate measurements and your ZIP code. We’ll recommend a film system based on the problems you want to solve.',
    serviceOptions: [
      'Anti-Graffiti Film',
      'Solar Control Film',
      'Safety & Security Film',
      'Clear UV Film',
      'Decorative & Branded Film',
      'Combined Film Package',
      'Not Sure',
    ],
  },
]

const servicesDropdown = serviceMenuItems
  .map((item) => `<a href="${item.href}">${item.label}</a>`)
  .join('')

const route = window.location.pathname.split('/').pop() || 'residential-window-film-los-angeles.html'
const page = servicePages.find((item) => item.file === route) ?? servicePages[0]

const serviceSelectOptions = (page.serviceOptions ?? serviceOptions)
  .map((option) => `<option value="${option}">${option}</option>`)
  .join('')

const projectImageByPage = {
  'residential-window-film-los-angeles.html': {
    alt: 'Residential window film Los Angeles solar control film installation on home glass',
    text: 'Residential window film for heat, glare, and privacy across Los Angeles.',
  },
  'commercial-window-film-los-angeles.html': {
    alt: 'Commercial window film Los Angeles office and storefront solar control film installation',
    text: 'Commercial film applications for storefronts, offices, glare control and an even exterior appearance.',
  },
  'safety-security-window-film-los-angeles.html': {
    alt: 'Safety security window film Los Angeles protection film on storefront glass and entry glazing',
    text: 'Safety film helps hold shattered glass together after impact.',
  },
  'anti-graffiti-window-film-los-angeles.html': {
    alt: 'Anti graffiti window film Los Angeles storefront glass protection installation',
    text: 'Anti-graffiti protection for storefront glass exposed to scratching, tagging and repeated vandalism.',
  },
  'decorative-privacy-window-film-los-angeles.html': {
    alt: 'Decorative privacy window film Los Angeles frosted film on office and interior glass',
    text: 'Decorative and privacy film for offices, bathrooms, conference rooms and interior glass.',
  },
  'smart-film-installation-los-angeles.html': {
    alt: 'Smart film installation Los Angeles switchable privacy film on office conference room glass',
    text: 'Switchable smart film for switchable privacy in clinics, offices and homes.',
  },
  'storefront-window-protection-los-angeles.html': {
    alt: 'Storefront window protection Los Angeles anti graffiti and safety film on retail glass',
    text: 'Storefront window film for glass protection, glare control, and a consistent look from the street.',
  },
}

const pageImage = projectImageByPage[page.file]

// Optional deep-content sections (rendered only when the page config provides them)
const filmTypesSection = page.filmTypes
  ? `
      <section id="film-options" class="section">
        <div class="section-heading">
          <p class="eyebrow">Film types</p>
          <h2>${page.filmTypesTitle}</h2>
        </div>
        <div class="card-grid two-up">
          ${page.filmTypes
            .map(
              ([title, body, link]) => `
                <article class="service-card">
                  <h3>${title}</h3>
                  <p>${body}</p>
                  ${link ? `<p class="card-link"><a href="${link.href}">${link.label}</a></p>` : ''}
                </article>
              `,
            )
            .join('')}
        </div>
      </section>
    `
  : ''

const attachmentSection = page.attachmentPoints
  ? `
      <section class="section split-section attachment-section">
        <div>
          <p class="eyebrow">Film + frame</p>
          <h2>${page.attachmentTitle}</h2>
          <p class="attachment-intro">${page.attachmentIntro}</p>
        </div>
        <div class="luxury-list">
          ${page.attachmentPoints.map((item) => `<div>${item}</div>`).join('')}
        </div>
      </section>
    `
  : ''

const doesDoesNotSection = page.doesList
  ? `
      <section class="section">
        <div class="section-heading">
          <p class="eyebrow">Performance</p>
          <h2>${page.doesTitle}</h2>
        </div>
        <div class="does-grid">
          <div class="does-col does-col-yes">
            <h3>What it does</h3>
            <ul>${page.doesList.map((item) => `<li>${item}</li>`).join('')}</ul>
          </div>
          <div class="does-col does-col-no">
            <h3>Limitations</h3>
            <ul>${page.doesNotList.map((item) => `<li>${item}</li>`).join('')}</ul>
          </div>
        </div>
      </section>
    `
  : ''

const whereBestSection = page.whereBest
  ? `
      <section class="section">
        <div class="section-heading">
          <p class="eyebrow">Where to install</p>
          <h2>${page.whereBestTitle}</h2>
        </div>
        <ul class="benefits-list where-best-list">
          ${page.whereBest.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </section>
    `
  : ''

const benefitsSection = page.benefits
  ? `
      <section class="section benefits-section">
        <div class="section-heading">
          <p class="eyebrow">${page.benefitsEyebrow ?? 'Benefits'}</p>
          <h2>${page.benefitsTitle}</h2>
        </div>
        <ul class="benefits-list">
          ${page.benefits.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </section>
    `
  : ''

// Older pages still use the title+body "solutions" cards; residential replaced
// them with the shorter benefits list above.
const solutionsSection = page.solutions
  ? `
      <section class="section">
        <div class="section-heading">
          <p class="eyebrow">Common applications</p>
          <h2>${page.solutionsTitle}</h2>
        </div>
        <div class="card-grid two-up">
          ${page.solutions
            .map(
              ([title, body]) => `
                <article class="service-card">
                  <h3>${title}</h3>
                  <p>${body}</p>
                </article>
              `,
            )
            .join('')}
        </div>
      </section>
    `
  : ''

const chooserSection = page.chooser
  ? `
      <section class="section">
        <div class="section-heading">
          <p class="eyebrow">Choosing a film</p>
          <h2>${page.chooserTitle}</h2>
        </div>
        <div class="chooser-table-wrap">
          <table class="chooser-table">
            <thead>
              <tr><th scope="col">${page.chooserHeadLeft ?? 'Your goal'}</th><th scope="col">${page.chooserHeadRight ?? 'Recommended film'}</th></tr>
            </thead>
            <tbody>
              ${page.chooser
                .map(
                  ([goal, film, href]) =>
                    `<tr><td>${goal}</td><td>${
                      href
                        ? `<a class="chooser-pick" href="${href}">${film}</a>`
                        : `<span class="chooser-pick">${film}</span>`
                    }</td></tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
    `
  : ''

// Compact explainer blocks (storefront uses three of them). Each is an
// intro paragraph, optional bullets and an optional internal link.
// `info` in a layout renders them all together; `info:0`, `info:1` … place a
// single block, so a page can interleave them with other sections.
const infoBlockSections = (page.infoBlocks ?? []).map(
        (block) => `
      <section class="section info-block-section">
        <div class="section-heading">
          <p class="eyebrow">${block.eyebrow}</p>
          <h2>${block.title}</h2>
        </div>
        <p class="info-block-intro">${block.intro}</p>
        ${
          block.points
            ? `<ul class="info-block-list">${block.points.map((p) => `<li>${p}</li>`).join('')}</ul>`
            : ''
        }
        ${block.link ? `<p class="info-block-link"><a href="${block.link.href}">${block.link.label}</a></p>` : ''}
      </section>
    `,
)

const infoSection = infoBlockSections.join('')

// Drawn diagram rather than a photograph, so it is labelled as illustrative and
// never sits in a projects grid.
const modesSection = page.modes
  ? `
      <section class="section modes-section">
        <div class="section-heading">
          <p class="eyebrow">${page.modes.eyebrow}</p>
          <h2>${page.modes.title}</h2>
        </div>
        <picture class="modes-figure">
          <source media="(max-width: 640px)" srcset="${page.modes.mobile.src}" width="${page.modes.mobile.w}" height="${page.modes.mobile.h}" />
          <img
            src="${page.modes.desktop.src}"
            alt="${page.modes.alt}"
            loading="lazy"
            decoding="async"
            width="${page.modes.desktop.w}"
            height="${page.modes.desktop.h}"
          />
        </picture>
        <p class="modes-note">${page.modes.note}</p>
      </section>
    `
  : ''

const projectsSection = page.projects
  ? `
      <section id="service-projects" class="section">
        <div class="section-heading">
          <p class="eyebrow">Real projects</p>
          <h2>${page.projectsTitle}</h2>
        </div>
        <div class="card-grid two-up project-mini-grid">
          ${page.projects
            .map(
              (project) => `
                <article class="service-card project-mini">
                  <img
                    src="${project.img}"
                    ${project.srcset ? `srcset="${project.srcset}" sizes="${project.sizes}"` : ''}
                    alt="${project.alt}"
                    ${project.lazy ? 'loading="lazy"' : ''}
                    decoding="async"
                    width="${project.w}"
                    height="${project.h}"
                  />
                  <div class="project-mini-body">
                    <h3 class="project-mini-title">${project.title}</h3>
                    <p class="project-mini-meta">${project.area} · ${project.tag}</p>
                    <p>${project.body}</p>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
        ${page.projectsNote ? `<p class="projects-note">${page.projectsNote}</p>` : ''}
        ${page.caseStudyLink ? `<p class="projects-note"><a href="${page.caseStudyLink.href}">${page.caseStudyLink.label} →</a></p>` : ''}
      </section>
    `
  : ''

const processSection = page.processSteps
  ? `
      <section class="section">
        <div class="section-heading">
          <p class="eyebrow">Process</p>
          <h2>${page.processTitle}</h2>
        </div>
        <div class="card-grid two-up process-grid">
          ${page.processSteps
            .map(
              ([title, body], index) => `
                <article class="service-card">
                  <h3><span class="process-step-num">${index + 1}.</span> ${title}</h3>
                  <p>${body}</p>
                </article>
              `,
            )
            .join('')}
        </div>
      </section>
    `
  : ''

const faqSection = page.faq
  ? `
      <section class="section service-faq-section">
        <div class="section-heading">
          <p class="eyebrow">FAQ</p>
          <h2>${page.faqTitle}</h2>
        </div>
        <div class="faq-list service-faq-list">
          ${page.faq
            .map(
              ([question, answer], index) => `
                <details${index === 0 ? ' open' : ''}><summary>${question}</summary><p>${answer}</p></details>
              `,
            )
            .join('')}
        </div>
      </section>
    `
  : ''

const areasSection = page.areasNote
  ? `
      <section class="section service-areas-note">
        <div class="section-heading">
          <p class="eyebrow">Where we work</p>
          <h2>${page.areasTitle ?? 'Service Areas'}</h2>
        </div>
        <p>${page.areasNote}</p>
      </section>
    `
  : ''

// Legacy filler section only for pages without the deeper content
const proofSection = page.filmTypes
  ? ''
  : `
      <section class="section service-proof-section">
        <div class="section-heading">
          <p class="eyebrow">Project fit</p>
          <h2>Film on existing glass</h2>
          <p>${pageImage.text}</p>
        </div>
      </section>
    `

const heroImage = page.heroImage
const heroSection = `
      <section class="section service-hero service-feature">
        <div class="service-hero-copy">
          <p class="eyebrow">${page.eyebrow}</p>
          <h1>${page.title}</h1>
          <p class="hero-text service-hero-text">${page.description}</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#contact">Get a Free Estimate</a>
            <a class="button button-secondary" href="${business.phoneHref}">Call Us</a>
          </div>
        </div>
        ${heroImage ? `
          <figure class="service-feature-media">
            <img class="service-hero-photo" src="${heroImage.src}"${heroImage.srcset ? ` srcset="${heroImage.srcset}" sizes="${heroImage.sizes}"` : ''} alt="${heroImage.alt}" fetchpriority="high" width="${heroImage.w}" height="${heroImage.h}" />
            ${heroImage.caption ? `<figcaption><strong>${heroImage.caption}</strong><span>Solcrest project · Los Angeles</span></figcaption>` : ''}
          </figure>
        ` : ''}
      </section>
      <nav class="service-quicknav" aria-label="On this page">
        ${page.filmTypes ? '<a href="#film-options">Film Options</a>' : ''}
        ${page.projects ? '<a href="#service-projects">Recent Projects</a>' : '<a href="/our-work.html">See Our Work</a>'}
        <a href="#contact">Free Estimate</a>
      </nav>
`


const problemsSection = `
      <section class="section split-section">
        <div>
          <p class="eyebrow">Your windows</p>
          <h2>${page.problemsTitle}</h2>
        </div>
        <div class="luxury-list">
          ${page.problems.map((item) => `<div>${item}</div>`).join('')}
        </div>
      </section>
    `

// Section order. Pages keep the historical order unless they declare their
// own `layout`, so existing pages render byte-identically.
const SECTIONS = {
  problems: problemsSection,
  filmTypes: filmTypesSection,
  attachment: attachmentSection,
  whereBest: whereBestSection,
  doesDoesNot: doesDoesNotSection,
  benefits: benefitsSection,
  solutions: solutionsSection,
  chooser: chooserSection,
  info: infoSection,
  modes: modesSection,
  projects: projectsSection,
  process: processSection,
  faq: faqSection,
  areas: areasSection,
  proof: proofSection,
}

const DEFAULT_LAYOUT = [
  'problems',
  'filmTypes',
  'attachment',
  'whereBest',
  'doesDoesNot',
  'benefits',
  'solutions',
  'chooser',
  'projects',
  'process',
  'faq',
  'areas',
  'proof',
]

const bodySections = (page.layout ?? DEFAULT_LAYOUT)
  .map((key) => {
    if (key.startsWith('info:')) return infoBlockSections[Number(key.slice(5))] ?? ''
    return SECTIONS[key] ?? ''
  })
  .join('\n')

// Label shared by the visible breadcrumb and the BreadcrumbList schema below,
// so the two can never describe the page differently.
const breadcrumbLabel = page.breadcrumb ?? page.eyebrow

document.querySelector('#app').innerHTML = `
  <div class="site-shell service-page-shell">
    <header class="topbar" id="topbar">
      <a class="brand" href="/" aria-label="Solcrest Film Co home">
        <img
          class="brand-logo"
          src="/solcrest-logo-light.png"
          alt="Solcrest Film Co logo"
        />
      </a>

      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open navigation menu">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div class="nav-shell" id="mobile-nav">
        <nav class="nav" aria-label="Main navigation">
          <a href="/#hero">Home</a>
          <div class="nav-dropdown">
            <button class="nav-dropdown-toggle" type="button" aria-expanded="false">Services</button>
            <div class="nav-dropdown-menu">
              ${servicesDropdown}
            </div>
          </div>
          <a href="/residential-window-film-los-angeles.html">Residential</a>
          <a href="/commercial-window-film-los-angeles.html">Commercial</a>
          <a href="/about.html">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div class="nav-actions">
          <a class="nav-cta nav-cta-secondary" href="${business.phoneHref}">Call Us</a>
          <a class="nav-cta" href="#contact">Get Estimate</a>
        </div>
      </div>
    </header>

    <main>
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">→</span>
        <span aria-current="page">${breadcrumbLabel}</span>
      </nav>

      ${heroSection}

      ${bodySections}

      <section class="section contact-section contact-section-form" id="contact">
        <div>
          <p class="eyebrow">Next step</p>
          <h2>${page.formIntro ? 'Not sure which film you need?' : 'Request an estimate for this service.'}</h2>
          <p>
            ${page.formIntro ?? 'Send your ZIP, service type, measurements and photos if you have them. Leave either a phone number or an email so we can get back to you.'}
          </p>
          <div class="contact-block">
            <a href="${business.phoneHref}">${business.phoneDisplay}</a>
            <a href="mailto:${business.email}">${business.email}</a>
            <a class="text-link" href="/">Back to Homepage</a>
          </div>
        </div>
        <form
          id="contact-form"
          class="contact-card"
          action="${business.estimateFormAction}"
          method="POST"
          enctype="multipart/form-data"
        >
          <input type="hidden" name="_subject" value="Solcrest Film Co — ${page.eyebrow} estimate request" />
          <input type="hidden" name="Service Category" value="${page.eyebrow}" />
          <input type="hidden" name="_replyto" value="" />
          <input type="text" name="_gotcha" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" />

          <p class="form-contact-hint">Please provide either a phone number or email.</p>

          <div class="form-grid two-column-form">
            <label>
              Name
              <input type="text" name="Name" autocomplete="name" required />
            </label>
            <label>
              Phone
              <input type="tel" name="Phone" autocomplete="tel" />
            </label>
            <label>
              Email
              <input type="email" name="Email" autocomplete="email" />
            </label>
            <label>
              ZIP Code
              <input type="text" name="ZIP" autocomplete="postal-code" required />
            </label>
          </div>

          <label>
            Service
            <select name="Service" required>
              <option value="" disabled selected>Select a service</option>
              ${serviceSelectOptions}
            </select>
          </label>

          <label>
            Message / Notes (optional)
            <textarea name="Message / Notes" rows="5" placeholder="Tell us about the glass, goals, square footage, or timeline."></textarea>
          </label>

          <label>
            Photo upload (optional)
            <span class="file-upload-field">
              <input type="file" name="Photo Upload" accept="image/*" multiple class="file-upload-input" />
              <button type="button" class="file-upload-button">Choose Files</button>
              <span class="file-upload-filename">No file chosen</span>
            </span>
          </label>

          ${smsConsentFields}

          <button class="button button-primary submit-button" type="submit">Request My Free Estimate</button>
          <p class="form-promise">We typically reply within one business day.</p>
          <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
        </form>
      </section>
    </main>
  </div>

  <footer class="footer footer-premium">
      <div class="footer-premium-inner footer-premium-inner-service">
        <div class="footer-col footer-col-brand">
          <img
            class="footer-logo"
            src="/solcrest-logo-header-dark.png"
            alt="Solcrest Film Co logo"
            width="573"
            height="202"
          />
          <p class="footer-tagline">Architectural Window Film Installation in Los Angeles</p>
        </div>
        <div class="footer-col footer-col-contact">
          <h3 class="footer-col-title">Contact</h3>
          <p><a href="${business.phoneHref}">${business.phoneDisplay}</a></p>
          <p><a href="mailto:${business.email}">${business.email}</a></p>
          <div class="social-links footer-premium-social">
            <a href="https://www.instagram.com/solcrestfilmco/" target="_blank" rel="noopener noreferrer" aria-label="Solcrest Film Co on Instagram">${icon('instagram')}</a>
            <a href="https://www.facebook.com/solcrestfilm/" target="_blank" rel="noopener noreferrer" aria-label="Solcrest Film Co on Facebook">${icon('facebook')}</a>
            <a href="https://share.google/TTXOlBBFKuizqpQMi" target="_blank" rel="noopener noreferrer" aria-label="Solcrest Film Co on Google Business Profile">${icon('google')}</a>
          </div>
        </div>
        <div class="footer-col footer-col-links">
          <h3 class="footer-col-title">Services</h3>
          <div class="footer-quick-links">
            <a href="/residential-window-film-los-angeles.html">Residential Window Film</a>
            <a href="/commercial-window-film-los-angeles.html">Commercial Window Film</a>
            <a href="/safety-security-window-film-los-angeles.html">Safety &amp; Security Film</a>
            <a href="/anti-graffiti-window-film-los-angeles.html">Anti-Graffiti Film</a>
            <a href="/decorative-privacy-window-film-los-angeles.html">Decorative &amp; Privacy Film</a>
            <a href="/smart-film-installation-los-angeles.html">Smart Film</a>
            <a href="/storefront-window-protection-los-angeles.html">Storefront Window Protection</a>
          </div>
        </div>
        <div class="footer-col footer-col-areas">
          <h3 class="footer-col-title">Service Areas</h3>
          <p class="footer-areas-text">
            Los Angeles, Beverly Hills, Glendale, Burbank, Woodland Hills, West Hills, Porter Ranch and nearby communities.
          </p>
          <div class="footer-quick-links footer-quick-links-tight">
            <a href="/our-work.html">Our Work</a>
            <a href="/about.html">About</a>
            <a href="#contact">Request an Estimate</a>
          </div>
        </div>
      </div>
      <div class="footer-premium-bottom">
        <p>&copy; ${new Date().getFullYear()} Solcrest Film Co. All rights reserved.</p>
        <p class="footer-legal-links">
          <a href="/privacy-policy">Privacy Policy</a>
          <span aria-hidden="true">·</span>
          <a href="/terms-and-conditions">Terms &amp; Conditions</a>
        </p>
      </div>
    </footer>

  <div class="sticky-cta-bar">
    <a class="sticky-cta-call" href="${business.phoneHref}">${icon('smartphone')}<span>Call</span></a>
    <a class="sticky-cta-request" href="#contact">${icon('badgeCheck')}<span>Get Estimate</span></a>
  </div>
`

const topbar = document.querySelector('.topbar')
const menuToggle = document.querySelector('.menu-toggle')
const navShell = document.querySelector('.nav-shell')
const dropdownToggle = document.querySelector('.nav-dropdown-toggle')
const contactForm = document.querySelector('#contact-form')
const formStatus = document.querySelector('#form-status')
const replyToField = contactForm?.querySelector('input[name="_replyto"]')
const fileUploadInput = contactForm?.querySelector('.file-upload-input')
const fileUploadButton = contactForm?.querySelector('.file-upload-button')
const fileUploadFilename = contactForm?.querySelector('.file-upload-filename')

fileUploadButton?.addEventListener('click', () => {
  fileUploadInput?.click()
})

fileUploadInput?.addEventListener('change', () => {
  if (!fileUploadFilename) return
  const files = fileUploadInput.files
  if (!files || files.length === 0) {
    fileUploadFilename.textContent = 'No file chosen'
  } else if (files.length === 1) {
    fileUploadFilename.textContent = files[0].name
  } else {
    fileUploadFilename.textContent = `${files.length} files selected`
  }
})

let lastScrollY = window.scrollY
let menuOpen = false
let servicesOpen = false

const setMenuState = (open) => {
  menuOpen = open
  if (!menuToggle || !navShell) return
  menuToggle.setAttribute('aria-expanded', String(open))
  navShell.classList.toggle('nav-shell-open', open)
  topbar?.classList.toggle('topbar-menu-open', open)
}

const setServicesState = (open) => {
  servicesOpen = open
  if (!dropdownToggle) return
  dropdownToggle.setAttribute('aria-expanded', String(open))
  dropdownToggle.parentElement?.classList.toggle('nav-dropdown-open', open)
}

window.addEventListener('scroll', () => {
  if (!topbar) return
  const currentY = window.scrollY
  if (!menuOpen && currentY > 120 && currentY > lastScrollY) {
    topbar.classList.add('topbar-hidden')
  } else {
    topbar.classList.remove('topbar-hidden')
  }
  lastScrollY = currentY
})

menuToggle?.addEventListener('click', () => {
  setMenuState(!menuOpen)
})

dropdownToggle?.addEventListener('click', () => {
  setServicesState(!servicesOpen)
})

document.addEventListener('click', (event) => {
  if (!servicesOpen) return
  const dropdown = dropdownToggle?.parentElement
  if (dropdown && !dropdown.contains(event.target)) {
    setServicesState(false)
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && servicesOpen) {
    setServicesState(false)
    dropdownToggle?.focus()
  }
})

navShell?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    setMenuState(false)
    setServicesState(false)
  })
})

window.addEventListener('resize', () => {
  if (window.innerWidth > 860) {
    setMenuState(false)
  }
})

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault()

  if (!formStatus) return
  const submitButton = contactForm.querySelector('.submit-button')
  const emailField = contactForm.querySelector('input[name="Email"]')
  const phoneField = contactForm.querySelector('input[name="Phone"]')
  const emailValue = emailField?.value?.trim() ?? ''
  const phoneValue = phoneField?.value?.trim() ?? ''
  if (replyToField) replyToField.value = emailValue

  if (!emailValue && !phoneValue) {
    formStatus.textContent = 'Please leave either a phone number or an email so we can get back to you.'
    emailField?.focus()
    return
  }

  const photoInput = contactForm.querySelector('input[name="Photo Upload"]')
  const selectedFiles = Array.from(photoInput?.files ?? [])

  if (selectedFiles.length > 10) {
    formStatus.textContent = 'Please upload up to 10 photos only.'
    photoInput?.focus()
    return
  }

  const formData = new FormData(contactForm)
  for (const [key, value] of Object.entries(leadAttribution('estimate_form'))) formData.set(key, value)
  if (selectedFiles.length > 1) {
    formData.delete('Photo Upload')
    selectedFiles.forEach((file) => {
      formData.append('Photo Upload', file)
    })
  } else if (selectedFiles.length === 0) {
    formData.delete('Photo Upload')
  }
  formStatus.textContent = 'Sending your request...'
  submitButton?.setAttribute('disabled', 'disabled')

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Form submission failed')
    }

    contactForm.reset()
    if (replyToField) replyToField.value = ''
    formStatus.textContent = "Thank you! We'll get back to you within 24 hours."
    trackLead('estimate_form')
  } catch (error) {
    formStatus.textContent = 'Something went wrong. Please call or text us and we will help you directly.'
  } finally {
    submitButton?.removeAttribute('disabled')
  }
})

// ── Structured data ─────────────────────────────
const PAGE_URL = `https://solcrestfilm.com/${page.file}`

// The communities named in the page copy and in the footer, so the markup does
// not claim coverage the page itself does not state.
const SCHEMA_AREAS = [
  'Los Angeles',
  'Beverly Hills',
  'Glendale',
  'Burbank',
  'Woodland Hills',
  'West Hills',
  'Porter Ranch',
  'West Hollywood',
  'Santa Monica',
  'Pasadena',
]

const schemas = []

// Ties each service page to the one LocalBusiness declared on the homepage
// rather than repeating the business details seven times.
schemas.push({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: page.title,
  serviceType: page.serviceType ?? page.eyebrow,
  description: page.description,
  url: PAGE_URL,
  provider: { '@id': 'https://solcrestfilm.com/#business' },
  areaServed: SCHEMA_AREAS.map((name) => ({ '@type': 'City', name })),
  ...(page.heroImage?.src ? { image: `https://solcrestfilm.com${page.heroImage.src}` } : {}),
})

// Mirrors the visible breadcrumb above the hero, label for label.
schemas.push({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://solcrestfilm.com/' },
    { '@type': 'ListItem', position: 2, name: breadcrumbLabel, item: PAGE_URL },
  ],
})

if (page.faq) {
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  })
}

/**
 * The blocks go inside #app, not <head>.
 *
 * The pre-render step captures `#app.innerHTML` and nothing else, so anything
 * appended to <head> at runtime never reached the static HTML — it only existed
 * for clients that execute JS, which is exactly the audience structured data is
 * not written for. Appending here puts it in the file a crawler reads.
 *
 * JSON-LD is a data block rather than an executed script, so body placement is
 * valid and the CSP script-src rule does not apply to it. `<` is escaped so a
 * stray "</script>" in any answer text could not close the block early.
 */
const schemaHost = document.querySelector('#app')
for (const schema of schemas) {
  schemaHost.insertAdjacentHTML(
    'beforeend',
    `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
  )
}

mountSmsConsent()
mountChatWidget()
mountOutboundTracking()
