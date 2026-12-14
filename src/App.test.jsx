import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

describe('Portfolio App', () => {
  it('renders main heading, sections, and skip link', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: /skip to main content/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /full[- ]stack software engineer/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /^skills$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /^experience$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /project highlights/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /^education$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /let's work together/i })).toBeInTheDocument();
    expect(screen.getByText('TypeScript (learning)')).toBeInTheDocument();
    expect(screen.getByText('React Native (learning)')).toBeInTheDocument();
    expect(screen.getByText('Node.js (learning)')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'DocNook' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'DESH Orbit' })).toBeInTheDocument();
  });

  it('opens and closes the CV modal with accessible dialog semantics', async () => {
    render(<App />);

    const resumeButtons = screen.getAllByRole('button', { name: /resume/i });
    fireEvent.click(resumeButtons[0]);

    const dialog = await screen.findByRole('dialog', {}, { timeout: 4000 });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    // Wait until useAccessibleModal's useEffect has attached keydown & moved focus inside dialog
    await waitFor(
      () => {
        expect(dialog.contains(document.activeElement)).toBe(true);
      },
      { timeout: 2000 }
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(
      () => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });

  it('toggles quick message composer in Contact section', () => {
    render(<App />);

    const toggleBtn = screen.getByRole('button', { name: /quick message/i });
    fireEvent.click(toggleBtn);

    expect(screen.getByPlaceholderText(/write your message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /open in mail client/i })).toBeInTheDocument();
  });
});
