import { escapeHtml } from './utils.ts';

export function stationDisplayName(rawName: string): string {
  const match = rawName.match(/^(.*?)[(（]試營運中[，,]\s*\d{1,2}\/\d{1,2}正式開幕[)）]$/);
  return match ? (match[1].trim() || '站名未提供') : rawName;
}

export function stationNameHtml(rawName: string): string {
  return `<span class="yt-station-name">${escapeHtml(stationDisplayName(rawName))}</span>`;
}
