// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { positionPill } from './glidePills';

describe('glide pills', () => {
  it('hides the pill when no tab is active', () => {
    const el = document.createElement('div');
    el.className = 'side-tabs gp-on';
    el.innerHTML = '<button>A</button><button>B</button>';
    positionPill(el);
    expect(el.classList.contains('gp-on')).toBe(false);
  });
  it('sets edge variables and direction for the active tab', () => {
    const el = document.createElement('div');
    el.innerHTML = '<button>A</button><button class="active">B</button>';
    document.body.appendChild(el);
    const btn = el.querySelector('button.active') as HTMLElement;
    Object.defineProperty(btn, 'offsetParent', { get: () => el });
    btn.getBoundingClientRect = () => ({ left: 50, top: 0, width: 40, height: 20, right: 90, bottom: 20, x: 50, y: 0, toJSON() {} });
    el.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 20, right: 200, bottom: 20, x: 0, y: 0, toJSON() {} });
    el.dataset.gpLeft = '0';
    el.dataset.gpTop = '0';
    positionPill(el);
    expect(el.classList.contains('gp-on')).toBe(true);
    expect(el.style.getPropertyValue('--gp-l')).toBe('50px');
    expect(el.dataset.gpDir).toBe('fwd');
  });
});
