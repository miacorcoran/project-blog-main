// Import React for creating components
import React from 'react';
// Import a helper function that retrieves the list of blog posts
import { getBlogPostList } from '@/helpers/file-helpers';
// Import a component that displays a summary of a single blog post
import BlogSummaryCard from '@/components/BlogSummaryCard';

import styles from './homepage.module.css';

// This component fetches and displays a list of blog post summaries
async function Home() {
  // Fetch the list of blog posts from a helper function
  const blogPosts = await getBlogPostList();
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.mainHeading}>
        Latest Content:
      </h1>

      {blogPosts.map(({ slug, ...delegated }) => (
        <BlogSummaryCard
          // Unique key for React's rendering
          key={slug}
          // Pass slug as a prop to identify the post
          slug={slug}
          // Spread the remaining post data
          {...delegated}
        />
      ))}
    </div>
  );
}

export default Home;
