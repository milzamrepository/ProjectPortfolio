export type ImageSlotKey =
  | 'kbstarHomeThumb'
  | 'kbstarMobileOverview'
  | 'kbstarShowcase2'
  | 'kbstarbizWeb'
  | 'kbstarbizShowcase2'
  | 'kbstarbizShowcase3'
  | 'kbstarbizShowcase4'
  | 'kbstarbizShowcase5'
  | 'kbstarbizShowcase6'
  | 'trustSolutions'
  | 'trustShowcase2'
  | 'trustShowcase3'
  | 'trustShowcase4'
  | 'trustShowcase5'
  | 'itConsultantLanding'
  | 'itConsultantShowcase2'
  | 'cartsierMobile'
  | 'cartsierShowcase2'
  | 'flowAuthMobile'
  | 'flowAuthShowcase2';

export interface ImageSlotDefinition {
  key: ImageSlotKey;
  projectId: string;
  projectTitle: string;
  label: string;
  description: string;
  stem: string;
  defaultExt: string;
  required: boolean;
}

export const IMAGE_SLOT_DEFINITIONS: ImageSlotDefinition[] = [
  {
    key: 'kbstarHomeThumb',
    projectId: 'kbstar-mobile-banking',
    projectTitle: 'KBstar Mobile Banking App',
    label: 'Card Thumbnail & Hero Banner',
    description: 'Shown on Home, Work cards, and the case study hero banner.',
    stem: 'background-1-b36863',
    defaultExt: 'png',
    required: true,
  },
  {
    key: 'kbstarMobileOverview',
    projectId: 'kbstar-mobile-banking',
    projectTitle: 'KBstar Mobile Banking App',
    label: 'UI Showcase — Screen 1',
    description: 'Primary mobile banking screen in the UI Showcase section.',
    stem: 'kbstar_mobile',
    defaultExt: 'png',
    required: true,
  },
  {
    key: 'kbstarShowcase2',
    projectId: 'kbstar-mobile-banking',
    projectTitle: 'KBstar Mobile Banking App',
    label: 'UI Showcase — Screen 2 (Optional)',
    description:
      'Additional KBstar Mobile Banking screen shown alongside Screen 1.',
    stem: 'kbstar_showcase_2',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'kbstarbizWeb',
    projectId: 'kbstarbiz',
    projectTitle: 'KBstarbiz',
    label: 'Card Thumbnail & Hero Banner',
    description: 'Shown on Home, Work cards, and the case study hero banner.',
    stem: 'kbstarbiz_web',
    defaultExt: 'png',
    required: true,
  },
  {
    key: 'kbstarbizShowcase2',
    projectId: 'kbstarbiz',
    projectTitle: 'KBstarbiz',
    label: 'UI Showcase — Screen 2 (Optional)',
    description: 'Additional KBstarbiz screen for the UI Showcase gallery.',
    stem: 'kbstarbiz_showcase_2',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'kbstarbizShowcase3',
    projectId: 'kbstarbiz',
    projectTitle: 'KBstarbiz',
    label: 'UI Showcase — Screen 3 (Optional)',
    description: 'Third KBstarbiz screen for the UI Showcase gallery.',
    stem: 'kbstarbiz_showcase_3',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'kbstarbizShowcase4',
    projectId: 'kbstarbiz',
    projectTitle: 'KBstarbiz',
    label: 'UI Showcase — Screen 4 (Optional)',
    description: 'Fourth KBstarbiz screen for the UI Showcase gallery.',
    stem: 'kbstarbiz_showcase_4',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'kbstarbizShowcase5',
    projectId: 'kbstarbiz',
    projectTitle: 'KBstarbiz',
    label: 'UI Showcase — Screen 5 (Optional)',
    description: 'Fifth KBstarbiz screen for the UI Showcase gallery.',
    stem: 'kbstarbiz_showcase_5',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'kbstarbizShowcase6',
    projectId: 'kbstarbiz',
    projectTitle: 'KBstarbiz',
    label: 'UI Showcase — Screen 6 (Optional)',
    description: 'Sixth KBstarbiz screen for the UI Showcase gallery.',
    stem: 'kbstarbiz_showcase_6',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'trustSolutions',
    projectId: 'trust-solutions',
    projectTitle: 'Trust Solutions',
    label: 'Card Thumbnail & Hero Banner',
    description: 'Shown on Home, Work cards, and the case study hero banner.',
    stem: 'trust_solutions',
    defaultExt: 'png',
    required: true,
  },
  {
    key: 'trustShowcase2',
    projectId: 'trust-solutions',
    projectTitle: 'Trust Solutions',
    label: 'UI Showcase — Screen 2 (Optional)',
    description: 'Additional Trust Solutions screen in UI Showcase.',
    stem: 'trust_showcase_2',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'trustShowcase3',
    projectId: 'trust-solutions',
    projectTitle: 'Trust Solutions',
    label: 'UI Showcase — Screen 3 (Optional)',
    description: 'Third Trust Solutions screen in UI Showcase.',
    stem: 'trust_showcase_3',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'trustShowcase4',
    projectId: 'trust-solutions',
    projectTitle: 'Trust Solutions',
    label: 'UI Showcase — Screen 4 (Optional)',
    description: 'Fourth Trust Solutions screen in UI Showcase.',
    stem: 'trust_showcase_4',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'trustShowcase5',
    projectId: 'trust-solutions',
    projectTitle: 'Trust Solutions',
    label: 'UI Showcase — Screen 5 (Optional)',
    description: 'Fifth Trust Solutions screen in UI Showcase.',
    stem: 'trust_showcase_5',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'itConsultantLanding',
    projectId: 'it-consultant-landing',
    projectTitle: 'Landing Page Desktop IT Consultant',
    label: 'Card Thumbnail, Hero & UI Showcase — Screen 1',
    description: 'Primary IT Consultant desktop landing page mockup.',
    stem: 'it_consultant_landing',
    defaultExt: 'png',
    required: true,
  },
  {
    key: 'itConsultantShowcase2',
    projectId: 'it-consultant-landing',
    projectTitle: 'Landing Page Desktop IT Consultant',
    label: 'UI Showcase — Screen 2 (Optional)',
    description: 'Additional IT Consultant screen in UI Showcase.',
    stem: 'it_consultant_showcase_2',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'cartsierMobile',
    projectId: 'cartsier-checkout-app',
    projectTitle: 'Cartsier Check Out App',
    label: 'Card Thumbnail, Hero & UI Showcase — Screen 1',
    description: 'Primary Cartsier Check Out App mobile screen.',
    stem: 'cartsier_mobile',
    defaultExt: 'png',
    required: true,
  },
  {
    key: 'cartsierShowcase2',
    projectId: 'cartsier-checkout-app',
    projectTitle: 'Cartsier Check Out App',
    label: 'UI Showcase — Screen 2 (Optional)',
    description: 'Additional Cartsier screen in UI Showcase.',
    stem: 'cartsier_showcase_2',
    defaultExt: 'png',
    required: false,
  },
  {
    key: 'flowAuthMobile',
    projectId: 'flow-register-sign-in',
    projectTitle: 'Flow Register and Sign In - Mobile App',
    label: 'Card Thumbnail, Hero & UI Showcase — Screen 1',
    description: 'Primary Flow Register and Sign In mobile screen.',
    stem: 'flow_register_sign_in',
    defaultExt: 'png',
    required: true,
  },
  {
    key: 'flowAuthShowcase2',
    projectId: 'flow-register-sign-in',
    projectTitle: 'Flow Register and Sign In - Mobile App',
    label: 'UI Showcase — Screen 2 (Optional)',
    description: 'Additional Flow Register and Sign In screen in UI Showcase.',
    stem: 'flow_register_sign_in_showcase_2',
    defaultExt: 'png',
    required: false,
  },
];

export function doesFileNameMatchStem(fileName: string, stem: string): boolean {
  const lastDot = fileName.lastIndexOf('.');
  const baseName = (lastDot > 0 ? fileName.slice(0, lastDot) : fileName).toLowerCase();
  const normalizedStem = stem.toLowerCase();
  if (baseName === normalizedStem) return true;
  if (!baseName.startsWith(`${normalizedStem}-`)) return false;
  const suffix = baseName.slice(normalizedStem.length + 1);
  return /^\d+$/.test(suffix);
}
