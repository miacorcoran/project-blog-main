import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import React from 'react';

// Fetches a list of all blog posts with metadata
export async function getBlogPostList() {
  // Read all file names in the /content directory
  const fileNames = await readDirectory('/content');
  const blogPosts = [];
  // Loop over each file
  for (let fileName of fileNames) {
    // Read raw file contents
    const rawContent = await readFile(
      `/content/${fileName}`
    );

    const { data: frontmatter } = matter(rawContent);
    // Push an object with slug + frontmatter into blogPosts array
    blogPosts.push({
      // Remove file extension for URL slugs
      slug: fileName.replace('.mdx', ''),
      ...frontmatter,
    });
  }
  // Sort posts by published date (newest first)
  return blogPosts.sort((p1, p2) =>
    p1.publishedOn < p2.publishedOn ? 1 : -1
  );
}

// Load a single blog post's content + frontmatter
export const loadBlogPost = React.cache(
  async function loadBlogPost(slug) {
    // Read the MDX file for this slug
    const rawContent = await readFile(
      `/content/${slug}.mdx`
    );

  const { data: frontmatter, content } =
    matter(rawContent);

    return { frontmatter, content };
  }
);

// Read a single file as UTF-8 string
function readFile(localPath) {
  return fs.readFile(
    path.join(process.cwd(), localPath),
    'utf8'
  );
}

// Read the contents of a directory and returns an array of file names
function readDirectory(localPath) {
  return fs.readdir(
    path.join(process.cwd(), localPath)
  );
}
