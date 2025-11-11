"use client";

// Component code is only downloaded and rendered when it's actually needed
import dynamic from 'next/dynamic';

const CircularColorsDemo = dynamic(() =>
  import('./CircularColorsDemo')
);

export default CircularColorsDemo;