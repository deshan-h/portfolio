import { env } from '../config/env';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1']);

/**
 * Loads Microsoft Clarity once in non-local production environments.
 */
export function initClarity({
  projectId = env.clarityId,
  isProd = import.meta.env.PROD,
  hostname = typeof window !== 'undefined' ? window.location.hostname : ''
} = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (!isProd) return false;
  if (LOCAL_HOSTS.has(hostname)) return false;
  if (!projectId) return false;

  const scriptSrc = `https://www.clarity.ms/tag/${projectId}`;
  if (document.querySelector(`script[src="${scriptSrc}"]`)) return false;

  window.clarity =
    window.clarity ||
    function clarityQueue(...args) {
      (window.clarity.q = window.clarity.q || []).push(args);
    };

  const script = document.createElement('script');
  script.async = true;
  script.src = scriptSrc;

  const firstScript = document.getElementsByTagName('script')[0];
  if (firstScript?.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }

  return true;
}

/**
 * Records a custom event when Microsoft Clarity is available.
 */
export function trackClarityEvent(eventName) {
  if (typeof window === 'undefined' || typeof window.clarity !== 'function') return;
  window.clarity('event', eventName);
}
