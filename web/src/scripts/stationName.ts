import { escapeHtml } from './utils.ts';

export function stationNameHtml(rawName: string): string {
  const match = rawName.match(/^(.*?)[(（]試營運中[，,]\s*(\d{1,2}\/\d{1,2})正式開幕[)）]$/);
  if (!match) return `<span class="yt-station-name">${escapeHtml(rawName)}</span>`;

  const [, name, openingDate] = match;
  return `<span class="yt-station-name">${escapeHtml(name.trim())} <span class="yt-station-status">試營運</span> <span class="yt-station-status">${escapeHtml(openingDate)} 正式開幕</span></span>`;
}
