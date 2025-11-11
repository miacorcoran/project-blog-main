'use client';
import React from 'react';
import clsx from 'clsx';
// Icons from react-feather for RSS feed and theme toggle
import { Rss, Sun, Moon } from 'react-feather';
// JS library for setting cookies in the browser
import Cookie from 'js-cookie';

// Import constants for theme handling
import {
  COLOR_THEME_COOKIE_NAME,
  LIGHT_TOKENS,
  DARK_TOKENS,
} from '@/constants';

// Import shared UI components
import Logo from '@/components/Logo';
import VisuallyHidden from '@/components/VisuallyHidden';

import styles from './Header.module.css';

function Header({
  initialTheme,
  className,
  ...delegated
}) {
  // State for tracking current theme
  const [theme, setTheme] =
    React.useState(initialTheme);

  // Function to toggle between light and dark themes
  function handleToggleTheme() {
    const newTheme =
      theme === 'light' ? 'dark' : 'light';
    // Update React state to re-render the component
    setTheme(newTheme);
    // Store the new theme in a cookie so it persists across sessions
    Cookie.set(COLOR_THEME_COOKIE_NAME, newTheme, {
      expires: 1000,
    });

    const newTokens =
      newTheme === 'light'
        ? LIGHT_TOKENS
        : DARK_TOKENS;
    // Access the root <html> element to apply theme globally
    const root = document.documentElement;
    root.setAttribute('data-color-theme', newTheme);
    Object.entries(newTokens).forEach(
      ([key, value]) => {
        root.style.setProperty(key, value);
      }
    );
  }
  // Rendering the header
  return (
    <header
      className={clsx(styles.wrapper, className)}
      {...delegated}
    >
      <Logo />
     {/* Action buttons (RSS feed, theme toggle) */}
      <div className={styles.actions}>
        <button className={styles.action}>
          <Rss
            size="1.5rem"
            style={{
              // Optical alignment
              transform: 'translate(2px, -2px)',
            }}
          />
          <VisuallyHidden>
            View RSS feed
          </VisuallyHidden>
        </button>
        {/* Dark / Light theme toggle button */}
        <button
          className={styles.action}
          onClick={handleToggleTheme}
        >
          {/* Icon changes depending on current theme */}
          {theme === 'light' ? (
            <Sun size="1.5rem" />
          ) : (
            <Moon size="1.5rem" />
          )}
          <VisuallyHidden>
            Toggle dark / light mode
          </VisuallyHidden>
        </button>
      </div>
    </header>
  );
}

export default Header;
