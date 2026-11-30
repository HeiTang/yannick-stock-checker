import { describe, expect, it } from 'vitest';
import { stationNameHtml } from './stationName.ts';

describe('station names', () => {
  it.each([
    ['紅線-左營站(試營運中，12/1正式開幕)', '12/1'],
    ['紅線-左營站（試營運中，1/23正式開幕）', '1/23'],
    ['紅線-左營站 (試營運中, 7/9正式開幕)', '7/9'],
  ])('renders two pills for %s', (rawName, date) => {
    expect(stationNameHtml(rawName)).toBe(
      `<span class="yt-station-name">紅線-左營站 <span class="yt-station-status">試營運</span> <span class="yt-station-status">${date} 正式開幕</span></span>`,
    );
  });

  it.each([
    '板南線-板橋站',
    '門市(一樓)',
    '門市(試營運中，開幕日未定)',
    '門市(試營運中，12/1正式開幕)一樓',
  ])('preserves %s', (rawName) => {
    expect(stationNameHtml(rawName)).toBe(`<span class="yt-station-name">${rawName}</span>`);
  });

  it('escapes upstream names with and without an opening notice', () => {
    expect(stationNameHtml('<img src=x>')).toBe('<span class="yt-station-name">&lt;img src=x&gt;</span>');
    expect(stationNameHtml('<img src=x>(試營運中，12/1正式開幕)')).toContain('&lt;img src=x&gt;');
  });
});
