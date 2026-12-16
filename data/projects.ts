export type ProjectCategory = 'Mobile App' | 'Website';

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  optional?: boolean;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  tools: string[];
  thumbnail: string;
  thumbnailAlt: string;
  summary: string;
  overview: string;
  objectives: string[];
  process: ProcessStage[];
  gallery: GalleryImage[];
}

export const IMAGE_ASSETS = {
  kbstarHomeThumb: '/images/background-1-b36863.png',
  kbstarMobileOverview: '/images/kbstar_mobile.png',
  kbstarShowcase2: '/images/kbstar_showcase_2.png',
  kbstarbizWeb: '/images/kbstarbiz_web.png',
  kbstarbizShowcase2: '/images/kbstarbiz_showcase_2.png',
  kbstarbizShowcase3: '/images/kbstarbiz_showcase_3.png',
  kbstarbizShowcase4: '/images/kbstarbiz_showcase_4.png',
  kbstarbizShowcase5: '/images/kbstarbiz_showcase_5.png',
  kbstarbizShowcase6: '/images/kbstarbiz_showcase_6.png',
  trustSolutions: '/images/trust_solutions.png',
  trustShowcase2: '/images/trust_showcase_2.png',
  trustShowcase3: '/images/trust_showcase_3.png',
  trustShowcase4: '/images/trust_showcase_4.png',
  trustShowcase5: '/images/trust_showcase_5.png',
  itConsultantLanding: '/images/it_consultant_landing.png',
  itConsultantShowcase2: '/images/it_consultant_showcase_2.png',
  cartsierMobile: '/images/cartsier_mobile.png',
  cartsierShowcase2: '/images/cartsier_showcase_2.png',
  flowAuthMobile: '/images/flow_register_sign_in.png',
  flowAuthShowcase2: '/images/flow_register_sign_in_showcase_2.png',
} as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kbstar-mobile-banking',
    slug: 'kbstar-mobile-banking-app',
    title: 'KBstar Mobile Banking App',
    category: 'Mobile App',
    year: '2023',
    role: 'UI/UX Designer',
    tools: ['Adobe XD'],
    thumbnail: IMAGE_ASSETS.kbstarHomeThumb,
    thumbnailAlt:
      'KBstar Mobile Banking App screens showing home dashboard, top-up and bills',
    summary:
      'A mobile banking app interface for KBstar focused on a user-friendly and visually streamlined experience for everyday financial activities.',
    overview:
      "A mobile banking application UI/UX design for KBstar, focused on delivering a user-friendly and streamlined experience for everyday financial activities. Designed around KB Bank's modern purple identity, the interface combines minimal UI elements, clear visual hierarchy, and intuitive navigation to make banking services more accessible and efficient.",
    objectives: [
      'Design a personalized dashboard featuring account information, promotions, benefits, and essential financial shortcuts.',
      'Organize top-up and bill payment services, including e-Wallets, data packages, and utilities, with intuitive navigation and quick search functionality.',
      'Simplify recurring Internet & TV bill payments through saved favorites, recent billers, clear transaction summaries, and built-in payment reminders.',
    ],
    process: [
      {
        step: '01',
        title: 'Brand Identity & Visual Strategy',
        description:
          "Established a visual direction based on KB Bank's modern purple identity, combining minimal UI elements with a clean visual hierarchy for a consistent banking experience.",
      },
      {
        step: '02',
        title: 'Dashboard & Navigation Structure',
        description:
          'Designed a personalized home screen featuring account information, promotions, financial tools, and icon-based navigation for faster access to essential services.',
      },
      {
        step: '03',
        title: 'Top-Up & Bill Payment Flows',
        description:
          'Organized e-Wallet, data package, and utility services into accessible categories, while designing a guided Internet & TV bill payment flow with saved favorites and recent billers.',
      },
      {
        step: '04',
        title: 'Wireframing & UI Design in Adobe XD',
        description:
          'Developed wireframes and polished UI screens in Adobe XD, focusing on intuitive interactions, streamlined payment steps, and clear transaction confirmation details.',
      },
    ],
    gallery: [
      {
        src: IMAGE_ASSETS.kbstarMobileOverview,
        alt: 'KBstar Mobile Banking App primary overview mockup',
      },
      {
        src: IMAGE_ASSETS.kbstarShowcase2,
        alt: 'KBstar Mobile Banking App top-up and bill payment screens',
        optional: true,
      },
    ],
  },
  {
    id: 'kbstarbiz',
    slug: 'kbstarbiz',
    title: 'KBstarbiz',
    category: 'Website',
    year: '2023',
    role: 'UI/UX Designer',
    tools: ['Adobe XD'],
    thumbnail: IMAGE_ASSETS.kbstarbizWeb,
    thumbnailAlt:
      'KBstarbiz business banking web application on an aluminum laptop',
    summary:
      'A business banking web platform designed to organize multi account cash flow, approvals, and transaction records in a structured workspace.',
    overview:
      'Responsive business internet banking interface for KBstarbiz, designed to help SMEs and large enterprises manage their financial operations efficiently. The platform provides accessible financial tools and organized transaction workflows, allowing business users to handle payments, payroll, loans, and other banking services through a clear and consistent interface.',
    objectives: [
      'Organize banking services through a structured navigation system covering transactions, payroll, loans, and tax payments.',
      'Develop a guided bill payment workflow with business biller details, transaction previews, and transparent fee breakdowns.',
      'Introduce an approval request process to support controlled and reliable business transactions.',
      'Maintain visual consistency, readability, and intuitive form interactions across the platform.',
    ],
    process: [
      {
        step: '01',
        title: 'Business Banking Structure',
        description:
          'Defined the overall interface structure around business banking needs, organizing essential services and financial tools for SMEs and enterprise users.',
      },
      {
        step: '02',
        title: 'Service Organization',
        description:
          'Designed a centralized dashboard with accessible shortcuts and a top navigation menu for transactions, payroll, loans, tax payments, and other banking services.',
      },
      {
        step: '03',
        title: 'Transaction & Payment Workflow',
        description:
          'Developed a structured bill payment journey, covering business biller information, transaction previews, fee breakdowns, and approval requests before payment execution.',
      },
      {
        step: '04',
        title: 'Interface Design & Design System',
        description:
          "Created responsive web interface layouts in Adobe XD, applying KB Bank's brand guidelines, purple color identity, consistent spacing, and clear form interactions to maintain usability across the platform.",
      },
    ],
    gallery: [
      {
        src: IMAGE_ASSETS.kbstarbizShowcase2,
        alt: 'KBstarbiz multi account cash flow and approval queue',
        optional: true,
      },
      {
        src: IMAGE_ASSETS.kbstarbizShowcase3,
        alt: 'KBstarbiz transaction table and statement workspace',
        optional: true,
      },
      {
        src: IMAGE_ASSETS.kbstarbizShowcase4,
        alt: 'KBstarbiz batch transfer approval queue',
        optional: true,
      },
      {
        src: IMAGE_ASSETS.kbstarbizShowcase5,
        alt: 'KBstarbiz bill payment workflow and fee breakdown',
        optional: true,
      },
      {
        src: IMAGE_ASSETS.kbstarbizShowcase6,
        alt: 'KBstarbiz account statement and export view',
        optional: true,
      },
    ],
  },
  {
    id: 'trust-solutions',
    slug: 'trust-solutions',
    title: 'Trust Solutions',
    category: 'Website',
    year: '2025',
    role: 'UI/UX Designer',
    tools: ['Figma'],
    thumbnail: IMAGE_ASSETS.trustSolutions,
    thumbnailAlt:
      'Trust Solutions enterprise web platform displayed on a studio monitor',
    summary:
      'A modern enterprise software interface crafted to present service operations, client workspaces, and structured reporting with clarity.',
    overview:
      "Desktop landing page concept for Trust Solutions, a business consulting platform designed to establish a professional and trustworthy online presence. The interface highlights the company's core services, business partnerships, and contact information through a clean layout, bold typography, and a refined gradient color palette. The overall design focuses on creating a strong first impression while making business information easy to explore and understand.",
    objectives: [
      'Establish a professional brand presence through a modern and visually consistent landing page.',
      'Build credibility by showcasing business partners and brand collaborations.',
      'Create an accessible contact section that encourages potential clients to connect with the company.',
      'Maintain clear visual hierarchy through bold typography, balanced spacing, and a refined gradient background.',
    ],
    process: [
      {
        step: '01',
        title: 'Visual Direction & Brand Identity',
        description:
          'Established a professional visual direction using a refined color palette, gradient backgrounds, and bold typography to communicate trust, credibility, and a premium business identity.',
      },
      {
        step: '02',
        title: 'Content Structure & Information Hierarchy',
        description:
          'Organized the landing page into key sections, including the hero area, company services, business partnerships, and contact information to create a clear browsing experience.',
      },
      {
        step: '03',
        title: 'Layout Design & Visual Composition',
        description:
          'Developed a clean desktop layout with balanced spacing, minimal UI components, and consistent visual elements to improve readability and maintain a cohesive appearance.',
      },
      {
        step: '04',
        title: 'UI Design & Final Refinement',
        description:
          'Designed and refined the final interface in Figma, focusing on typography, color consistency, visual hierarchy, and intuitive navigation to deliver a polished web experience.',
      },
    ],
    gallery: [
      {
        src: IMAGE_ASSETS.trustShowcase2,
        alt: 'Trust Solutions services, partnerships, and contact sections',
        optional: true,
      },
      {
        src: IMAGE_ASSETS.trustShowcase3,
        alt: 'Trust Solutions editorial layout and typography system',
        optional: true,
      },
      {
        src: IMAGE_ASSETS.trustShowcase4,
        alt: 'Trust Solutions service capabilities and modular grid',
        optional: true,
      },
      {
        src: IMAGE_ASSETS.trustShowcase5,
        alt: 'Trust Solutions responsive desktop view',
        optional: true,
      },
    ],
  },
  {
    id: 'it-consultant-landing',
    slug: 'landing-page-desktop-it-consultant',
    title: 'Landing Page Desktop IT Consultant',
    category: 'Website',
    year: '2025',
    role: 'UI/UX Designer',
    tools: ['Figma'],
    thumbnail: IMAGE_ASSETS.itConsultantLanding,
    thumbnailAlt:
      'IT Consultant desktop landing page mockup on a studio display',
    summary:
      'A desktop landing page design for an IT consultancy, pairing editorial typography and generous whitespace with clear service positioning.',
    overview:
      "Desktop landing page concept for an IT consulting company, designed to communicate innovation, professionalism, and technological expertise through a modern digital experience. The interface combines a dark monochrome color palette, metallic 3D visuals, and bold typography to create a distinctive futuristic identity. With a clean layout and intuitive navigation, the design aims to present the company's services while establishing a strong and trustworthy brand presence.",
    objectives: [
      'Establish a distinctive technology focused identity through a dark monochrome theme and metallic 3D visuals.',
      'Create a strong hero section with bold typography and clear call to action buttons to capture user attention.',
      'Organize website content with minimal navigation, balanced spacing, and clear visual hierarchy for an intuitive browsing experience.',
      'Build a professional digital presence that reflects innovation, credibility, and modern IT consulting services.',
    ],
    process: [
      {
        step: '01',
        title: 'Visual Concept & Art Direction',
        description:
          'Explored a futuristic design direction using a dark monochrome palette and metallic 3D elements to establish a premium technology aesthetic.',
      },
      {
        step: '02',
        title: 'Hero Section & Brand Presentation',
        description:
          'Developed a visually engaging hero section with bold typography and prominent call to action buttons to communicate the brand message and encourage user engagement.',
      },
      {
        step: '03',
        title: 'Layout Composition & Navigation',
        description:
          'Structured the landing page with minimal navigation, clean spacing, rounded components, and soft shadows to create a balanced and distraction free browsing experience.',
      },
      {
        step: '04',
        title: 'Wireframing & Interface Refinement',
        description:
          'Translated the initial concept into a polished desktop interface in Figma, refining typography, visual hierarchy, component consistency, and overall usability.',
      },
    ],
    gallery: [
      {
        src: IMAGE_ASSETS.itConsultantLanding,
        alt: 'IT Consultant desktop landing page hero and layout',
      },
      {
        src: IMAGE_ASSETS.itConsultantShowcase2,
        alt: 'IT Consultant service sections and visual details',
        optional: true,
      },
    ],
  },
  {
    id: 'cartsier-checkout-app',
    slug: 'cartsier-check-out-app',
    title: 'Cartsier Check Out App',
    category: 'Mobile App',
    year: '2025',
    role: 'UI/UX Designer',
    tools: ['Figma'],
    thumbnail: IMAGE_ASSETS.cartsierMobile,
    thumbnailAlt:
      'Cartsier Check Out App mobile shopping and checkout interface on a smartphone',
    summary:
      'A mobile checkout app interface designed to simplify cart review, payment selection, and order confirmation in a clean flow.',
    overview:
      'Mobile checkout interface concept for Cartsier, an e commerce application designed to provide a smooth and intuitive shopping experience. The design focuses on simplifying the purchasing journey through clear product information, accessible item customization, and a streamlined checkout flow. Combining a warm orange accent with a clean layout, the interface creates a visually engaging experience while helping users complete their purchases with ease.',
    objectives: [
      'Create a minimalist shopping cart that presents product details, pricing, and selected variations clearly.',
      'Simplify product customization with accessible quantity selectors and size and color options.',
      'Reduce friction throughout the purchasing journey with a consistent transition from product selection to cart and checkout.',
    ],
    process: [
      {
        step: '01',
        title: 'User Flow & Purchase Journey',
        description:
          'Mapped the shopping journey from product selection to cart and checkout, identifying the essential steps needed to complete a purchase efficiently.',
      },
      {
        step: '02',
        title: 'Product Information & Cart Structure',
        description:
          'Designed a clean card based shopping cart that organizes product images, details, pricing, quantity controls, and variation options in an easy to understand layout.',
      },
      {
        step: '03',
        title: 'Interaction Design & Checkout Navigation',
        description:
          'Focused on intuitive interactions through accessible customization controls and a prominent checkout button, helping users move naturally between each purchasing stage.',
      },
      {
        step: '04',
        title: 'Visual Refinement',
        description:
          'Refined the interface in Figma using a warm orange accent, light background, and consistent UI components.',
      },
    ],
    gallery: [
      {
        src: IMAGE_ASSETS.cartsierMobile,
        alt: 'Cartsier Check Out App primary screens',
      },
      {
        src: IMAGE_ASSETS.cartsierShowcase2,
        alt: 'Cartsier Check Out App cart customization and checkout flow',
        optional: true,
      },
    ],
  },
  {
    id: 'flow-register-sign-in',
    slug: 'flow-register-and-sign-in-mobile-app',
    title: 'Flow Register and Sign In - Mobile App',
    category: 'Mobile App',
    year: '2025',
    role: 'UI/UX Designer',
    tools: ['Figma'],
    thumbnail: IMAGE_ASSETS.flowAuthMobile,
    thumbnailAlt:
      'Flow Register and Sign In mobile app screens showing clean sign in and registration flows',
    summary:
      'A mobile authentication interface designed to simplify account access through clean layouts, intuitive form interactions, and a seamless sign in and registration experience.',
    overview:
      'A mobile authentication UI/UX concept featuring Sign Up, Sign In, and Forgot Password screens, designed to provide a seamless and user friendly account access experience. The interface combines a clean layout, structured form fields, and modern purple gradient accents to create a welcoming visual identity. With a focus on simplicity and accessibility, the design helps users navigate authentication tasks quickly and comfortably.',
    objectives: [
      'Create a clean and minimal authentication interface that makes account access simple and intuitive.',
      'Improve form usability through clear labels, structured input fields, password visibility, and Remember Me options.',
      'Design a straightforward password recovery flow that helps users regain account access with minimal friction.',
      'Maintain visual consistency across all authentication screens through a cohesive purple gradient color palette.',
    ],
    process: [
      {
        step: '01',
        title: 'Authentication Flow Planning',
        description:
          'Structured the core user journey across Sign Up, Sign In, and Forgot Password screens to ensure users can access and recover their accounts through clear navigation.',
      },
      {
        step: '02',
        title: 'Form Design & Interaction Patterns',
        description:
          'Designed structured input fields with clear labels and placeholders, alongside password visibility and Remember Me options to improve form usability.',
      },
      {
        step: '03',
        title: 'Visual Language & UI Composition',
        description:
          'Applied a minimal layout with spacious elements, soft shadows, and purple gradient accents to create a modern visual identity while keeping the interface easy to navigate.',
      },
      {
        step: '04',
        title: 'Prototyping & Interface Refinement',
        description:
          'Developed the screens in Figma and refined the visual hierarchy, component consistency, and interaction flow to deliver a cohesive authentication experience.',
      },
    ],
    gallery: [
      {
        src: IMAGE_ASSETS.flowAuthMobile,
        alt: 'Flow Register and Sign In mobile authentication screens',
      },
      {
        src: IMAGE_ASSETS.flowAuthShowcase2,
        alt: 'Flow Register and Sign In form interaction and verification views',
        optional: true,
      },
    ],
  },
];

export function getProjectById(id: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((project) => project.id === id);
}
