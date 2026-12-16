import fs from 'node:fs';
import path from 'node:path';
import {
  IMAGE_ASSETS,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from '@/data/projects';
import {
  IMAGE_SLOT_DEFINITIONS,
  doesFileNameMatchStem,
  type ImageSlotKey,
} from '@/lib/imageSlots';

const IMAGE_EXT_REGEX = /\.(png|jpe?g|webp|avif|gif)$/i;

export function getAvailableImageFiles(): string[] {
  try {
    const imagesDir = path.join(process.cwd(), 'public', 'images');
    if (!fs.existsSync(imagesDir)) return [];
    return fs
      .readdirSync(imagesDir)
      .filter((file) => IMAGE_EXT_REGEX.test(file))
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}

export function hasAnyLocalImages(): boolean {
  return getAvailableImageFiles().length > 0;
}

function withVersionParam(fileName: string): string {
  try {
    const fullPath = path.join(process.cwd(), 'public', 'images', fileName);
    const stat = fs.statSync(fullPath);
    return `/images/${fileName}?v=${Math.floor(stat.mtimeMs)}`;
  } catch {
    return `/images/${fileName}`;
  }
}

function findMatchingLocalFile(
  defaultPath: string,
  files: string[],
  keywords: string[],
  excludeKeywords: string[] = []
): string | null {
  if (files.length === 0) return null;

  const defaultFile = path.basename(defaultPath).toLowerCase();
  const defaultStem = path.parse(defaultFile).name.toLowerCase();

  // 1. Exact filename match
  const exact = files.find((f) => f.toLowerCase() === defaultFile);
  if (exact) return withVersionParam(exact);

  // 2. Same filename stem (exact or timestamp-versioned, any image extension)
  const sameStem = files.find((f) => doesFileNameMatchStem(f, defaultStem));
  if (sameStem) return withVersionParam(sameStem);

  // 3. Explicit keyword match across uploaded filenames
  if (keywords.length > 0) {
    const keywordMatch = files.find((f) => {
      const lower = f.toLowerCase();
      const hasExclude = excludeKeywords.some((ex) => lower.includes(ex));
      if (hasExclude) return false;
      return keywords.some((kw) => lower.includes(kw));
    });
    if (keywordMatch) return withVersionParam(keywordMatch);
  }

  return null;
}

const ASSET_KEYWORD_MAP: Record<
  string,
  { keywords: string[]; exclude?: string[] }
> = {
  [IMAGE_ASSETS.kbstarHomeThumb]: {
    keywords: ['background', 'kbstar_home', 'kbstar-home'],
    exclude: ['kbstarbiz', 'showcase'],
  },
  [IMAGE_ASSETS.kbstarMobileOverview]: {
    keywords: ['kbstar_mobile', 'kbstar-mobile'],
    exclude: ['kbstarbiz', 'showcase'],
  },
  [IMAGE_ASSETS.kbstarShowcase2]: {
    keywords: ['kbstar_showcase_2', 'kbstar-showcase-2'],
    exclude: ['kbstarbiz'],
  },
  [IMAGE_ASSETS.kbstarbizWeb]: {
    keywords: ['kbstarbiz_web', 'kbstarbiz-web', 'starbiz'],
    exclude: ['showcase'],
  },
  [IMAGE_ASSETS.kbstarbizShowcase2]: {
    keywords: ['kbstarbiz_showcase_2', 'kbstarbiz-showcase-2'],
  },
  [IMAGE_ASSETS.kbstarbizShowcase3]: {
    keywords: ['kbstarbiz_showcase_3', 'kbstarbiz-showcase-3'],
  },
  [IMAGE_ASSETS.kbstarbizShowcase4]: {
    keywords: ['kbstarbiz_showcase_4', 'kbstarbiz-showcase-4'],
  },
  [IMAGE_ASSETS.kbstarbizShowcase5]: {
    keywords: ['kbstarbiz_showcase_5', 'kbstarbiz-showcase-5'],
  },
  [IMAGE_ASSETS.kbstarbizShowcase6]: {
    keywords: ['kbstarbiz_showcase_6', 'kbstarbiz-showcase-6'],
  },
  [IMAGE_ASSETS.trustSolutions]: {
    keywords: ['trust_solutions', 'trust-solutions'],
    exclude: ['showcase'],
  },
  [IMAGE_ASSETS.trustShowcase2]: {
    keywords: ['trust_showcase_2', 'trust-showcase-2'],
  },
  [IMAGE_ASSETS.trustShowcase3]: {
    keywords: ['trust_showcase_3', 'trust-showcase-3'],
  },
  [IMAGE_ASSETS.trustShowcase4]: {
    keywords: ['trust_showcase_4', 'trust-showcase-4'],
  },
  [IMAGE_ASSETS.trustShowcase5]: {
    keywords: ['trust_showcase_5', 'trust-showcase-5'],
  },
  [IMAGE_ASSETS.itConsultantLanding]: {
    keywords: ['it_consultant_landing', 'it-consultant-landing', 'consultant'],
    exclude: ['showcase'],
  },
  [IMAGE_ASSETS.itConsultantShowcase2]: {
    keywords: ['it_consultant_showcase_2', 'it-consultant-showcase-2'],
  },
  [IMAGE_ASSETS.cartsierMobile]: {
    keywords: ['cartsier_mobile', 'cartsier-mobile'],
    exclude: ['showcase'],
  },
  [IMAGE_ASSETS.cartsierShowcase2]: {
    keywords: ['cartsier_showcase_2', 'cartsier-showcase-2'],
  },
  [IMAGE_ASSETS.flowAuthMobile]: {
    keywords: ['flow_register_sign_in', 'flow-register-sign-in', 'flow_auth'],
    exclude: ['showcase'],
  },
  [IMAGE_ASSETS.flowAuthShowcase2]: {
    keywords: [
      'flow_register_sign_in_showcase_2',
      'flow-register-sign-in-showcase-2',
    ],
  },
};

function resolveLocalMatch(defaultPath: string, files: string[]): string | null {
  const rule = ASSET_KEYWORD_MAP[defaultPath];
  return findMatchingLocalFile(
    defaultPath,
    files,
    rule?.keywords ?? [],
    rule?.exclude ?? []
  );
}

export function resolveProjectsWithLocalImages(): PortfolioProject[] {
  const files = getAvailableImageFiles();
  if (files.length === 0) {
    return PORTFOLIO_PROJECTS;
  }

  return PORTFOLIO_PROJECTS.map((project) => {
    const resolvedThumbnail =
      resolveLocalMatch(project.thumbnail, files) ?? project.thumbnail;

    const seenSrc = new Set<string>();
    const resolvedGallery = project.gallery.flatMap((item) => {
      const localMatch = resolveLocalMatch(item.src, files);

      // Optional extra showcase slots are only shown once an image is actually uploaded
      if (item.optional && !localMatch) {
        return [];
      }

      const finalSrc = localMatch ?? item.src;
      if (seenSrc.has(finalSrc)) {
        return [];
      }
      seenSrc.add(finalSrc);

      return [{ ...item, src: finalSrc }];
    });

    return {
      ...project,
      thumbnail: resolvedThumbnail,
      gallery: resolvedGallery,
    };
  });
}

export function getResolvedSlotStatus(): Record<ImageSlotKey, string | null> {
  const files = getAvailableImageFiles();
  const status = {} as Record<ImageSlotKey, string | null>;

  for (const def of IMAGE_SLOT_DEFINITIONS) {
    const defaultPath = IMAGE_ASSETS[def.key];
    status[def.key] = resolveLocalMatch(defaultPath, files);
  }

  return status;
}

export function getMissingRequiredSlotCount(
  slotStatus: Record<ImageSlotKey, string | null>
): number {
  return IMAGE_SLOT_DEFINITIONS.filter(
    (def) => def.required && !slotStatus[def.key]
  ).length;
}
