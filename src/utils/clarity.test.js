import { describe, it, expect, vi, afterEach } from 'vitest';
import { initClarity, trackClarityEvent } from './clarity';

describe('Microsoft Clarity integration', () => {
  afterEach(() => {
    delete window.clarity;
    document.querySelectorAll('script[src*="clarity.ms"]').forEach((el) => el.remove());
  });

  it('skips loading Clarity in non-production or on localhost', () => {
    expect(initClarity({ projectId: 'zm4jjo3p3e', isProd: false, hostname: 'deshan-h.github.io' })).toBe(false);
    expect(initClarity({ projectId: 'zm4jjo3p3e', isProd: true, hostname: 'localhost' })).toBe(false);
    expect(document.querySelector('script[src*="clarity.ms"]')).toBeNull();
  });

  it('injects Clarity script once on non-local production hosts', () => {
    const first = initClarity({ projectId: 'zm4jjo3p3e', isProd: true, hostname: 'deshan-h.github.io' });
    const second = initClarity({ projectId: 'zm4jjo3p3e', isProd: true, hostname: 'deshan-h.github.io' });

    expect(first).toBe(true);
    expect(second).toBe(false);
    expect(document.querySelectorAll('script[src="https://www.clarity.ms/tag/zm4jjo3p3e"]')).toHaveLength(1);
    expect(typeof window.clarity).toBe('function');
  });

  it('tracks custom events safely when Clarity is available or absent', () => {
    expect(() => trackClarityEvent('cv_opened')).not.toThrow();

    const spy = vi.fn();
    window.clarity = spy;
    trackClarityEvent('cv_opened');
    expect(spy).toHaveBeenCalledWith('event', 'cv_opened');
  });
});
