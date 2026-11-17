import { statSync } from 'node:fs';
import { join } from 'node:path';

const MB = 1024 * 1024;

export function formatFileSize(bytes: number): string {
  const megabytes = bytes / MB;
  return megabytes >= 1
    ? `${megabytes.toLocaleString('sk-SK', { maximumFractionDigits: 1 })} MB`
    : `${Math.round(bytes / 1024)} kB`;
}

export function publicFileSize(path: string): string {
  return formatFileSize(statSync(join(process.cwd(), 'public', path)).size);
}
