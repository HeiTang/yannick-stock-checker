import { describe, expect, it } from 'vitest';
import { stationDisplayName, stationNameHtml } from './stationName.ts';

describe('station names', () => {
  it.each([
    '紅線-左營站(試營運中，12/1正式開幕)',
    '紅線-左營站（試營運中，1/23正式開幕）',
    '紅線-左營站 (試營運中, 7/9正式開幕)',
  ])('removes the opening notice from %s', (rawName) => {
    expect(stationDisplayName(rawName)).toBe('紅線-左營站');
    expect(stationNameHtml(rawName)).toBe('<span class="yt-station-name">紅線-左營站</span>');
  });

  it.each([
    '板南線-板橋站',
    '門市(一樓)',
    '門市(試營運中，開幕日未定)',
    '門市(試營運中，12/1正式開幕)一樓',
  ])('preserves %s', (rawName) => {
    expect(stationDisplayName(rawName)).toBe(rawName);
    expect(stationNameHtml(rawName)).toBe(`<span class="yt-station-name">${rawName}</span>`);
  });

  it('preserves other parentheses before a recognized suffix', () => {
    expect(stationDisplayName('門市(一樓)(試營運中，12/1正式開幕)')).toBe('門市(一樓)');
  });

  it('uses a fallback name when a recognized notice follows only whitespace', () => {
    const rawName = ' 　(試營運中，12/1正式開幕)';
    expect(stationDisplayName(rawName)).toBe('站名未提供');
    expect(stationNameHtml(rawName)).toBe('<span class="yt-station-name">站名未提供</span>');
  });

  it('escapes upstream names with and without an opening notice', () => {
    expect(stationNameHtml('<img src=x>')).toBe('<span class="yt-station-name">&lt;img src=x&gt;</span>');
    expect(stationNameHtml('<img src=x>(試營運中，12/1正式開幕)')).toBe('<span class="yt-station-name">&lt;img src=x&gt;</span>');
  });
});
