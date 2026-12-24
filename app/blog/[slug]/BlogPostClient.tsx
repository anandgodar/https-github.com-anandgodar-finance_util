'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

import { blogContent } from '../../../lib/blog-content';
import { getCalculatorForBlog } from '../../../lib/blog-calculator-map';
import { toolPath } from '../../../lib/paths';
import SiteShell from '../../../components/SiteShell';
import AuthorBio from '../../../components/AuthorBio';
import BlogRelated from '../../../components/BlogRelated';
import { ToolType } from '../../../types';

type BlogPostClientProps = {
  slug: string;
};

export default function BlogPostClient({ slug }: BlogPostClientProps) {
  const router = useRouter();
  const Guide = blogContent[slug];

  if (!Guide) {
    throw new Error(`lib/blog-content.tsx has no component for "${slug}"`);
  }

  return (
    <SiteShell activeTool={ToolType.BLOG_INDEX}>
      <main className="w-full max-w-4xl">
        <article>
          <Guide onNavigate={(tool) => router.push(toolPath(tool))} />
        </article>
        <BlogRelated id={`blog/${slug}` as ToolType} calculator={getCalculatorForBlog(slug)} />
        <AuthorBio />
      </main>
    </SiteShell>
  );
}
