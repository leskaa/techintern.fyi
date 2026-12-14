import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

test('opens the internship submission form from the main navigation', async () => {
  const initialUrl = window.location.href;
  window.history.replaceState(null, '', '#/admin');
  // jsdom does not implement the media query API used by Ant Design's grid.
  vi.stubGlobal('matchMedia', (media: string) => ({
    media,
    matches: false,
    addListener() {},
    removeListener() {},
  }));

  try {
    render(<App />);
    expect(await screen.findByLabelText('Email')).toBeInstanceOf(HTMLInputElement);
    fireEvent.click(screen.getByRole('link', { name: 'Add Internship' }));
    expect(await screen.findByLabelText('Company')).toBeInstanceOf(HTMLInputElement);
    expect(window.location.hash).toBe('#/addinternship');
  } finally {
    cleanup();
    vi.unstubAllGlobals();
    window.history.replaceState(null, '', initialUrl);
  }
});
