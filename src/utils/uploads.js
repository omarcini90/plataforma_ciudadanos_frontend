/** Base pública de archivos estáticos del API (`/uploads`). */
export function uploadsBaseUrl() {
  const explicit = (import.meta.env.VITE_UPLOADS_URL || '').trim().replace(/\/$/, '');
  if (explicit) return explicit;
  const api = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1').replace(
    /\/api\/v1\/?$/,
    '',
  );
  return `${api.replace(/\/$/, '')}/uploads`;
}

/**
 * Convierte `citizen_documents.file_path` (ruta absoluta o relativa) a URL pública.
 * Ej: `.../uploads/citizens/12/ine/abc.pdf` → `{base}/citizens/12/ine/abc.pdf`
 */
export function documentPublicUrl(filePath) {
  if (!filePath) return null;
  const raw = String(filePath).trim();
  if (/^https?:\/\//i.test(raw)) return raw;

  const normalized = raw.replace(/\\/g, '/');
  const lower = normalized.toLowerCase();
  const marker = '/uploads/';
  const idx = lower.lastIndexOf(marker);
  let relative;
  if (idx >= 0) {
    relative = normalized.slice(idx + marker.length);
  } else {
    const cidx = normalized.indexOf('citizens/');
    relative = cidx >= 0 ? normalized.slice(cidx) : normalized.split('/').filter(Boolean).pop();
  }
  if (!relative) return null;
  return `${uploadsBaseUrl()}/${relative.replace(/^\//, '')}`;
}

export function isPdfDocument(doc) {
  const mime = (doc?.mime_type || '').toLowerCase();
  const name = (doc?.original_name || doc?.file_path || '').toLowerCase();
  return mime.includes('pdf') || name.endsWith('.pdf');
}

export function isImageDocument(doc) {
  const mime = (doc?.mime_type || '').toLowerCase();
  if (mime.startsWith('image/')) return true;
  const name = (doc?.original_name || doc?.file_path || '').toLowerCase();
  return /\.(jpe?g|png|webp|gif)$/i.test(name);
}
