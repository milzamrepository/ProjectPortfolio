import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import {
  IMAGE_SLOT_DEFINITIONS,
  doesFileNameMatchStem,
  type ImageSlotKey,
} from '@/lib/imageSlots';
import { getResolvedSlotStatus } from '@/lib/resolveProjectImages';

const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

const MIME_TO_EXT: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
};

const VALID_EXTS = new Set(['png', 'jpg', 'jpeg', 'webp']);

function getSlotDef(slot: string | null) {
  if (!slot) return undefined;
  return IMAGE_SLOT_DEFINITIONS.find((def) => def.key === slot);
}

export async function GET() {
  const slots = getResolvedSlotStatus();
  return NextResponse.json({ slots });
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const slotValue = formData.get('slot');
    const fileValue = formData.get('file');

    if (typeof slotValue !== 'string') {
      return NextResponse.json(
        { error: 'Missing image slot identifier.' },
        { status: 400 }
      );
    }

    const slotDef = getSlotDef(slotValue);
    if (!slotDef) {
      return NextResponse.json(
        { error: 'Invalid image slot identifier.' },
        { status: 400 }
      );
    }

    if (!(fileValue instanceof File)) {
      return NextResponse.json(
        { error: 'No image file provided.' },
        { status: 400 }
      );
    }

    if (fileValue.size === 0 || fileValue.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'Image must be between 1 byte and 15 MB.' },
        { status: 400 }
      );
    }

    const originalExt = path
      .extname(fileValue.name || '')
      .replace('.', '')
      .toLowerCase();
    const ext =
      MIME_TO_EXT[fileValue.type] ||
      (VALID_EXTS.has(originalExt) ? originalExt : '');

    if (!ext) {
      return NextResponse.json(
        { error: 'Unsupported image format. Please use PNG, JPG, or WebP.' },
        { status: 400 }
      );
    }

    const imagesDir = path.join(process.cwd(), 'public', 'images');
    await fs.mkdir(imagesDir, { recursive: true });

    // Remove older files for the same slot stem so the newly uploaded image wins
    const existing = await fs.readdir(imagesDir);
    await Promise.all(
      existing
        .filter((f) => doesFileNameMatchStem(f, slotDef.stem))
        .map((f) => fs.unlink(path.join(imagesDir, f)))
    );

    const targetFilename = `${slotDef.stem}-${Date.now()}.${ext}`;
    const targetPath = path.join(imagesDir, targetFilename);
    const arrayBuffer = await fileValue.arrayBuffer();
    await fs.writeFile(targetPath, Buffer.from(arrayBuffer));

    const slots = getResolvedSlotStatus();
    return NextResponse.json({
      url: slots[slotDef.key] ?? `/images/${targetFilename}`,
      slots,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to save uploaded image.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const slotKey = req.nextUrl.searchParams.get('slot') as ImageSlotKey | null;
    const slotDef = getSlotDef(slotKey);
    if (!slotDef) {
      return NextResponse.json(
        { error: 'Invalid image slot identifier.' },
        { status: 400 }
      );
    }

    const imagesDir = path.join(process.cwd(), 'public', 'images');
    try {
      const existing = await fs.readdir(imagesDir);
      await Promise.all(
        existing
          .filter((f) => doesFileNameMatchStem(f, slotDef.stem))
          .map((f) => fs.unlink(path.join(imagesDir, f)))
      );
    } catch {
      // Directory might not exist yet
    }

    const slots = getResolvedSlotStatus();
    return NextResponse.json({ slots });
  } catch {
    return NextResponse.json(
      { error: 'Failed to delete image.' },
      { status: 500 }
    );
  }
}
