import { defineConfig } from 'sanity';
import { structureTool, type StructureResolver } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ysld117o';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

const structure: StructureResolver = (S) =>
  S.list()
    .title('Jamro Tools Content')
    .items([
      S.documentTypeListItem('toolContent').title('Tools Content'),
      S.divider(),
      S.documentTypeListItem('blogPost').title('Blog Posts'),
      S.documentTypeListItem('category').title('Blog Categories'),
      S.divider(),
      S.documentTypeListItem('contactQuery').title('Contact Queries'),
    ]);

export default defineConfig({
  basePath: '/admin',
  projectId,
  dataset,
  title: 'Jamro Tools Admin',
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
  },
});
