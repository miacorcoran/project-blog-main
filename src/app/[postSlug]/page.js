import React from 'react';
// Import the MDXRemote component for rendering MDX content
import { MDXRemote } from 'next-mdx-remote/rsc';
import { BLOG_TITLE } from '@/constants';
// Import a helper that loads a single blog post by slug
import { loadBlogPost } from '@/helpers/file-helpers';
// Import a component map for MDX
import COMPONENT_MAP from '@/helpers/mdx-components';
// Import a component that displays the blog post’s header section (title, date, etc.)
import BlogHero from '@/components/BlogHero';
// Styles
import styles from './postSlug.module.css';

export async function generateMetadata({ params }) {
  // Extract the post slug (unique identifier from the URL)
  const { postSlug } = await params;
  // Load the blog post content and metadata based on the slug
  const { frontmatter } = await loadBlogPost(
    postSlug
  );
  // Return metadata 
  return {
    title: `${frontmatter.title} • ${BLOG_TITLE}`,
    description: frontmatter.abstract,
  };
}

// The main BlogPost page component
async function BlogPost({ params }) {
  // Extract the slug from URL parameters
  const { postSlug } = await params;
  // Load both the metadata (frontmatter) and content of the post
  const { frontmatter, content } =
    await loadBlogPost(postSlug);
  // Render the blog post page
  return (
    <article className={styles.wrapper}>
      {/* Blog header: title and publication date */}
      <BlogHero
        title={frontmatter.title}
        publishedOn={frontmatter.publishedOn}
      />
      <div className={styles.page}>
      {/* Render the post’s MDX content using MDXRemote */}
      <MDXRemote
          source={content}
          components={COMPONENT_MAP}
        />
      </div>
    </article>
  );
}

export default BlogPost;
