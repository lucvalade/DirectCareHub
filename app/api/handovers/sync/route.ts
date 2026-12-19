import { NextRequest, NextResponse } from 'next/server';
import { uploadAudioToStorage } from '@/lib/firebase/storage';
import { generateStructuredShiftNote } from '@/actions/scribeShift';

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const MAX_AUDIO_BYTES = 25 * 1024 * 1024;
const ALLOWED_AUDIO_MIME = new Map<string, 'audio/webm' | 'audio/mp4' | 'audio/wav'>([
  ['audio/webm', 'audio/webm'],
  ['audio/mp4', 'audio/mp4'],
  ['audio/wav', 'audio/wav'],
]);

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const audioEntry = formData.get('audio');
    const shiftIdEntry = formData.get('shiftId');

    if (!(audioEntry instanceof File) || typeof shiftIdEntry !== 'string') {
      return NextResponse.json({ error: 'Missing payload data' }, { status: 400 });
    }

    const shiftId = shiftIdEntry.trim();
    if (!SAFE_ID_REGEX.test(shiftId)) {
      return NextResponse.json({ error: 'Invalid shift identifier' }, { status: 400 });
    }

    if (audioEntry.size === 0 || audioEntry.size > MAX_AUDIO_BYTES) {
      return NextResponse.json({ error: 'Audio file must be between 1 byte and 25MB' }, { status: 400 });
    }

    const baseMime = (audioEntry.type || 'audio/webm').split(';')[0].trim().toLowerCase();
    const normalizedMime = ALLOWED_AUDIO_MIME.get(baseMime);
    if (!normalizedMime) {
      return NextResponse.json({ error: 'Unsupported audio MIME type' }, { status: 400 });
    }

    // 1. Upload to Firebase Storage or base64 fallback
    const uploadResult = await uploadAudioToStorage(audioEntry, shiftId);

    // 2. Process via Gemini 2.5 Flash
    const structuredNote = await generateStructuredShiftNote(
      uploadResult.fileUri,
      normalizedMime,
      uploadResult.isBase64
    );

    return NextResponse.json({ success: true, note: structuredNote }, { status: 200 });
  } catch (error) {
    console.error('Background sync processing failed:', error);
    return NextResponse.json({ error: 'Sync failed' }, { status: 500 });
  }
}
