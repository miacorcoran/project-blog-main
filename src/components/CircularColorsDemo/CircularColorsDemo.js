'use client';
import React from 'react';
import clsx from 'clsx';
// Framer Motion for smooth animations and transitions
import { motion } from 'framer-motion';
// Importing icons (Play, Pause, Reset) from react-feather icon
import {
  Play,
  Pause,
  RotateCcw,
} from 'react-feather';
// Custom layout and accessibility components
import Card from '@/components/Card';
import VisuallyHidden from '@/components/VisuallyHidden';

import styles from './CircularColorsDemo.module.css';

// Color options used in the circular demo
const COLORS = [
  { label: 'red', value: 'hsl(348deg 100% 60%)' },
  { label: 'yellow', value: 'hsl(50deg 100% 55%)' },
  { label: 'blue', value: 'hsl(235deg 100% 65%)' },
];

// This visualizes how modulo can cycle through a list of items
function CircularColorsDemo() {
  // Generate a unique ID for the animation layout (Framer Motion needs stable IDs)
  const id = React.useId();
    // Component state:
    // Status: controls whether the animation is running or paused
    const [status, setStatus] = React.useState('idle');
      // TimeElapsed: counts the number of seconds passed
    const [timeElapsed, setTimeElapsed] =
      React.useState(0);
    // useEffect hook runs every time `status` changes.
    React.useEffect(() => {
      // If not playing, don’t start the timer
      if (status !== 'playing') {
        return;
      }
      // Start a repeating timer that updates timeElapsed every 1s
      const intervalId = window.setInterval(() => {
        setTimeElapsed(
          (currentValue) => currentValue + 1
        );
      }, 1000);
      // Cleanup: clear the timer when status changes or component unmounts
      return () => {
        window.clearInterval(intervalId);
      };
    }, [status]);
    // Compute the currently selected color
    const selectedColor =
      COLORS[timeElapsed % COLORS.length];

  // Render the visual interface
  return (
    <Card as="section" className={styles.wrapper}>
            {/* Color display area, shows three color boxes The currently selected one is highlighted and animated. */}
      <ul className={styles.colorsWrapper}>
        {COLORS.map((color, index) => {
          // Check if this color is the currently active one
          const isSelected =
            color.value === selectedColor.value;

          return (
            <li className={styles.color} key={index}>
              {/* Animated outline around the selected color box */}
              {isSelected && (
                  <motion.div
                  layoutId={`${id}-selected-color-outline`}
                  className={
                    styles.selectedColorOutline
                  }
                />
              )}
              {/* Color square itself */}
              <div
                className={clsx(
                  styles.colorBox,
                  isSelected &&
                    styles.selectedColorBox
                )}
                style={{
                  backgroundColor: color.value,
                }}
              >
                <VisuallyHidden>
                  {color.label}
                </VisuallyHidden>
              </div>
            </li>
          );
        })}
      </ul>


      {/* Timer and control buttons section */}
      <div className={styles.timeWrapper}>
        {/* Display elapsed time */}
        <dl className={styles.timeDisplay}>
          <dt>Time Elapsed</dt>
          <dd>{timeElapsed}</dd>
        </dl>
        {/* Play / Pause / Reset controls */}
        <div className={styles.actions}>
        {/* Play / Pause toggle button */}
        <button
            onClick={() => {
              if (status === 'playing') {
                setStatus('idle');
              } else {
                setStatus('playing');
                setTimeElapsed(timeElapsed + 1);
              }
            }}
          >
            {/* Show Pause icon if playing, else Play icon */}
            {status === 'playing' ? (
              <Pause />
            ) : (
              <Play />
            )}
            <VisuallyHidden>
              {status === 'playing'
                ? 'Pause'
                : 'Play'}
            </VisuallyHidden>
          </button>
          {/* Reset button: stops and resets time counter */}
          <button
            onClick={() => {
              setStatus('idle');
              setTimeElapsed(0);
            }}
          >
            <RotateCcw />
            <VisuallyHidden>Reset</VisuallyHidden>
          </button>
        </div>
      </div>
    </Card>
  );
}

export default CircularColorsDemo;
