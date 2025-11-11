"use client";

// It allows components to be loaded only when needed, improving performance
import dynamic from 'next/dynamic';

const DivisionGroupsDemo = dynamic(() =>
  import('./DivisionGroupsDemo')
);

export default DivisionGroupsDemo;