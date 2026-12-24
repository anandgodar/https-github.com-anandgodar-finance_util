import React from 'react';
import type { Metadata } from 'next';

import BlogIndex from '../../components/BlogIndex';
import SiteShell from '../../components/SiteShell';
import { guideGroups } from '../../lib/site-map';
import { TOOL_METADATA } from '../../lib/tool-metadata';
import { toolPath } from '../../lib/paths';
import { fitTitle, clampDescription } from '../../lib/seo';
import { ToolType } from '../../types';

export const dynamic = 'force-static';

const { title, desc } = TOOL_METADATA[ToolType.BLOG_INDEX];

export const metadata: Metadata = {
  title: fitTitle(title),
  description: clampDescription(desc),
  alternates: {
    canonical: 'https://quantcurb.com/blog/'
  },
  openGraph: {
    title,
    description: desc,
    url: 'https://quantcurb.com/blog/',
    siteName: 'QuantCurb',
    type: 'website',
    images: [{ url: 'https://quantcurb.com/og-image.png', width: 1200, height: 630, alt: title }]
  },
  twitter: { card: 'summary_large_image', title, description: desc, images: ['https://quantcurb.com/og-image.png'] }
};

export default function BlogIndexPage() {
  const guides = guideGroups.flatMap((g) => g.items);
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description: desc,
    url: 'https://quantcurb.com/blog/',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: guides.length,
      itemListElement: guides.map((id, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: TOOL_METADATA[id].title,
        url: `https://quantcurb.com${toolPath(id)}`
      }))
    }
  };

  return (
    <SiteShell activeTool={ToolType.BLOG_INDEX}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <main>
        <BlogIndex />
      </main>
    </SiteShell>
  );
}
