import React from 'react';
// Import Google Fonts
import {
  Work_Sans,
  Spline_Sans_Mono,
} from 'next/font/google';
import clsx from 'clsx';
// The cookies helper
import { cookies } from 'next/headers';

// Import shared constants for theme and site settings
import {
  // The main title of the blog (used in metadata)
  BLOG_TITLE,
  // Name of the cookie that stores light/dark mode preference
  COLOR_THEME_COOKIE_NAME,
  // CSS variables for the light color theme
  LIGHT_TOKENS,
  // CSS variables for the dark color theme
  DARK_TOKENS,
} from '@/constants';

// Import global UI components
// Top navigation/header bar
import Header from '@/components/Header';
// Bottom footer section
import Footer from '@/components/Footer';
// Wrapper to respect user's motion-reduction settings
import RespectMotionPreferences from '@/components/RespectMotionPreferences';
import './styles.css';

// Configure Google Fonts
const mainFont = Work_Sans({
  subsets: ['latin'],
  // Show fallback font while the main one loads
  display: 'fallback',
  weight: 'variable',
  variable: '--font-family',
});
const monoFont = Spline_Sans_Mono({
  subsets: ['latin'],
  display: 'fallback',
  weight: 'variable',
  variable: '--font-family-mono',
});

// Static metadata for the site
export const metadata = {
  title: BLOG_TITLE,
  description: 'A wonderful blog about JavaScript',
};

// Root Layout Component
// Defines the global HTML structure shared across all pages
async function RootLayout({ children }) {
  // Access cookies server-side, retrieves the user's saved color theme
  const savedTheme = (await cookies()).get(
    COLOR_THEME_COOKIE_NAME
  );
  // Fallback to light theme if no cookie is found.
  const theme = savedTheme?.value || 'light';

  // Return the full HTML structure of the app.
  return (
    <RespectMotionPreferences>
      <html
        lang="en"
        className={clsx(
          mainFont.variable,
          monoFont.variable
        )}
        data-color-theme={theme}
        style={
          theme === 'light'
            ? LIGHT_TOKENS
            : DARK_TOKENS
        }
      >
        <body>
          <Header initialTheme={theme} />
          {/* The main content area where individual pages render */}
          <main>{children}</main>
          {/* The footer at the bottom of every page */}
          <Footer />
        </body>
      </html>
    </RespectMotionPreferences>
  );
}

export default RootLayout;
