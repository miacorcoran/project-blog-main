import React from 'react';
import Link from 'next/link';
//import { format } from 'date-fns';
import { format, isValid } from 'date-fns';

import Card from '@/components/Card';
import styles from './BlogSummaryCard.module.css';

function BlogSummaryCard({
  slug,
  title,
  publishedOn,
  abstract,
}) {
    // Make sure href is defined here
    const href = `/${slug}`;

    // Safely parse the date
    const date = publishedOn ? new Date(publishedOn) : null;
    const humanizedDate =
      date && isValid(date) ? format(date, 'MMMM do, yyyy') : 'Unknown date';

  return (
    <Card className={styles.wrapper}>
      <Link href={href} className={styles.title}>
        {title}
      </Link>
      <time dateTime={publishedOn}>{humanizedDate}</time>
      <p>
        {abstract}{' '}
        <Link
          href={href}
          className={styles.continueReadingLink}
        >
          Continue reading{' '}
          <span className={styles.arrow}>→</span>
        </Link>
      </p>
    </Card>
  );
}

export default BlogSummaryCard;
