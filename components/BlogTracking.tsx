'use client';

import { useEffect } from 'react';
import { trackBlogView } from '../utils/metaPixel';

interface BlogTrackingProps {
  title: string;
  category?: string;
}

export default function BlogTracking({ title, category }: BlogTrackingProps) {
  useEffect(() => {
    // Track blog post view
    trackBlogView(title, category);
  }, [title, category]);

  return null; // This component doesn't render anything
}
