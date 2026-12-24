import { TOOL_METADATA } from './tool-metadata';
import { ToolType } from '../types';

export type BlogMetadata = {
  title: string;
  description: string;
  slug: string;
};

// Server-safe metadata for generateStaticParams and generateMetadata, derived
// from TOOL_METADATA so a guide's title and description live in one place.
export const blogMetadata: Record<string, BlogMetadata> = Object.fromEntries(
  Object.values(ToolType)
    .filter((id) => id.startsWith('blog/'))
    .map((id) => {
      const slug = id.replace('blog/', '');
      return [slug, { title: TOOL_METADATA[id].title, description: TOOL_METADATA[id].desc, slug }];
    })
);

export const blogSlugs = Object.keys(blogMetadata);
