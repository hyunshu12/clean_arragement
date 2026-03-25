import '@testing-library/jest-dom/vitest';
import { afterEach, beforeAll, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

beforeAll(() => {
  if (typeof window !== 'undefined') {
    window.scrollTo = vi.fn();
    window.open = vi.fn();
    window.print = vi.fn();
  }

  if (typeof HTMLElement !== 'undefined') {
    HTMLElement.prototype.scrollIntoView = vi.fn();
  }

  if (typeof URL !== 'undefined') {
    URL.createObjectURL = vi.fn(() => 'blob:mock-url');
    URL.revokeObjectURL = vi.fn();
  }

  if (typeof HTMLAnchorElement !== 'undefined') {
    HTMLAnchorElement.prototype.click = vi.fn();
  }

  if (typeof HTMLInputElement !== 'undefined') {
    HTMLInputElement.prototype.click = vi.fn();
  }
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  if (typeof window !== 'undefined') {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
  }
});
