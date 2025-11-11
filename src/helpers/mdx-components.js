
// Custom component for displaying formatted code blocks.
import CodeSnippet from '@/components/CodeSnippet';
// Demo component to show grouped divisions.
import DivisionGroupsDemo from '@/components/DivisionGroupsDemo';
// Custom demo component that visualizes circular color patterns.
import CircularColorsDemo from '@/components/CircularColorsDemo';

// Creating component map
const COMPONENT_MAP = {
  // Replace <pre> tags (default Markdown code blocks) with the custom <CodeSnippet> React component.
  // Allows syntax highlighting, copy buttons, etc.
  pre: CodeSnippet,
  DivisionGroupsDemo,
  CircularColorsDemo,
};

export default COMPONENT_MAP;