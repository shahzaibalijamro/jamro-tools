import { defineArrayMember, defineField, defineType } from 'sanity';

const CATEGORY_OPTIONS = [
  { title: 'Financial', value: 'financial' },
  { title: 'Math', value: 'math' },
  { title: 'Health', value: 'health' },
  { title: 'Unit', value: 'unit' },
  { title: 'Date & Time', value: 'date-time' },
  { title: 'Engineering', value: 'engineering' },
  { title: 'Science', value: 'science' },
  { title: 'Education', value: 'educational' },
  { title: 'Text Tools', value: 'text-tools' },
  { title: 'Converters', value: 'converters' },
  { title: 'SEO Tools', value: 'seo' },
  { title: 'Developer Tools', value: 'dev-tools' },
  { title: 'Image Tools', value: 'image-tools' },
  { title: 'PDF Tools', value: 'pdf-tools' },
  { title: 'Security Tools', value: 'security' },
  { title: 'Others', value: 'others' },
];

export const toolContent = defineType({
  name: 'toolContent',
  title: 'Tool Content',
  type: 'document',
  fieldsets: [
    {
      name: 'hero',
      title: 'Hero Overrides (Optional)',
      options: { collapsible: true, collapsed: true },
    },
    {
      name: 'seo',
      title: 'SEO Overrides (Optional)',
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Tool Name',
      type: 'string',
      description: 'Internal display name in Sanity Studio.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Tool Slug',
      type: 'slug',
      description:
        'Must match the code tool slug (for example: mortgage-calculator, percentage-increase-calculator, word-counter).',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) =>
        Rule.required().custom((value) => {
          const current = value?.current;
          if (!current) return 'Slug is required.';
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(current)) {
            return 'Slug must be lowercase letters, numbers, and single hyphens only.';
          }
          return true;
        }),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'Optional category tag for filtering and organizing tools in Studio.',
      options: {
        list: CATEGORY_OPTIONS,
      },
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero Title Override',
      type: 'string',
      fieldset: 'hero',
      description: 'Optional H1 override for the tool page. Leave blank to use the code default.',
    }),
    defineField({
      name: 'heroDescription',
      title: 'Hero Description Override',
      type: 'text',
      rows: 3,
      fieldset: 'hero',
      description: 'Optional subtitle override under the H1. Leave blank to use the code default.',
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO Title Override',
      type: 'string',
      fieldset: 'seo',
      description: 'Optional <title> / Open Graph title override.',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Description Override',
      type: 'text',
      rows: 3,
      fieldset: 'seo',
      description: 'Optional meta description override.',
    }),
    defineField({
      name: 'blocks',
      title: 'About This Tool (Editorial Blocks)',
      type: 'array',
      description:
        'Modular content blocks rendered in the editorial section. Paragraphs, bullets, and examples support **bold**, `code`, and [link](url).',
      of: [
        defineArrayMember({
          name: 'toolTextBlock',
          title: 'Text Section',
          type: 'object',
          fields: [
            defineField({
              name: 'heading',
              title: 'Section Heading',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'paragraphs',
              title: 'Paragraphs',
              type: 'array',
              of: [defineArrayMember({ type: 'text', rows: 3 })],
            }),
            defineField({
              name: 'bullets',
              title: 'Bullet Points (Optional)',
              type: 'array',
              of: [defineArrayMember({ type: 'string' })],
            }),
          ],
          preview: {
            select: { title: 'heading', paragraphs: 'paragraphs' },
            prepare({ title, paragraphs }) {
              const count = Array.isArray(paragraphs) ? paragraphs.length : 0;
              return {
                title: title || 'Text Section',
                subtitle: `Text · ${count} paragraph${count === 1 ? '' : 's'}`,
              };
            },
          },
        }),
        defineArrayMember({
          name: 'toolFormulaBlock',
          title: 'Formulas Section',
          type: 'object',
          fields: [
            defineField({
              name: 'heading',
              title: 'Section Heading',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'items',
              title: 'Formulas',
              type: 'array',
              validation: (Rule) => Rule.required().min(1),
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'heading',
                      title: 'Formula Title',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: 'formula',
                      title: 'Formula Expression',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: 'example',
                      title: 'Explanation / Example Lines',
                      type: 'array',
                      of: [defineArrayMember({ type: 'text', rows: 2 })],
                    }),
                  ],
                  preview: {
                    select: { title: 'heading', subtitle: 'formula' },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: 'heading', items: 'items' },
            prepare({ title, items }) {
              const count = Array.isArray(items) ? items.length : 0;
              return {
                title: title || 'Formulas Section',
                subtitle: `Formulas · ${count} item${count === 1 ? '' : 's'}`,
              };
            },
          },
        }),
        defineArrayMember({
          name: 'toolStepsBlock',
          title: 'Step-by-Step Section',
          type: 'object',
          fields: [
            defineField({
              name: 'heading',
              title: 'Section Heading',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'groups',
              title: 'Step Groups',
              type: 'array',
              validation: (Rule) => Rule.required().min(1),
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'heading',
                      title: 'Group Title',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: 'steps',
                      title: 'Numbered Steps',
                      type: 'array',
                      validation: (Rule) => Rule.required().min(1),
                      of: [defineArrayMember({ type: 'text', rows: 2 })],
                    }),
                    defineField({
                      name: 'example',
                      title: 'Worked Example Lines',
                      type: 'array',
                      of: [defineArrayMember({ type: 'text', rows: 2 })],
                    }),
                  ],
                  preview: {
                    select: { title: 'heading', steps: 'steps' },
                    prepare({ title, steps }) {
                      const count = Array.isArray(steps) ? steps.length : 0;
                      return {
                        title: title || 'Step Group',
                        subtitle: `${count} step${count === 1 ? '' : 's'}`,
                      };
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: 'heading', groups: 'groups' },
            prepare({ title, groups }) {
              const count = Array.isArray(groups) ? groups.length : 0;
              return {
                title: title || 'Steps Section',
                subtitle: `Steps · ${count} group${count === 1 ? '' : 's'}`,
              };
            },
          },
        }),
        defineArrayMember({
          name: 'toolExamplesBlock',
          title: 'Examples Grid Section',
          type: 'object',
          fields: [
            defineField({
              name: 'heading',
              title: 'Section Heading',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'items',
              title: 'Example Cards',
              type: 'array',
              validation: (Rule) => Rule.required().min(1),
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'heading',
                      title: 'Example Title',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: 'lines',
                      title: 'Lines',
                      type: 'array',
                      validation: (Rule) => Rule.required().min(1),
                      of: [defineArrayMember({ type: 'text', rows: 2 })],
                    }),
                  ],
                  preview: {
                    select: { title: 'heading' },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: 'heading', items: 'items' },
            prepare({ title, items }) {
              const count = Array.isArray(items) ? items.length : 0;
              return {
                title: title || 'Examples Section',
                subtitle: `Examples · ${count} card${count === 1 ? '' : 's'}`,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'faq',
      title: 'Frequently Asked Questions',
      type: 'array',
      description:
        'Rendered in the FAQ accordion and emitted as FAQPage JSON-LD. Answers support **bold**, `code`, [link](url), blank lines for paragraphs, and `* ` bullets.',
      of: [
        defineArrayMember({
          name: 'faqItem',
          title: 'FAQ Item',
          type: 'object',
          fields: [
            defineField({
              name: 'q',
              title: 'Question',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'a',
              title: 'Answer',
              type: 'text',
              rows: 4,
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: 'q', subtitle: 'a' },
          },
        }),
      ],
    }),
    defineField({
      name: 'relatedTools',
      title: 'Related Tools Override (Optional)',
      type: 'array',
      description:
        'Optional manual list of up to 4 related tool links shown in the sidebar. Leave empty to auto-select from the same category.',
      validation: (Rule) => Rule.max(4),
      of: [
        defineArrayMember({
          name: 'relatedToolLink',
          title: 'Related Tool',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'href',
              title: 'Path / URL',
              type: 'string',
              description: 'Relative path such as /tools/calculators/financial/loan-calculator',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Short Description (Optional)',
              type: 'string',
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'href' },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      category: 'category',
    },
    prepare({ title, slug, category }) {
      const parts = [category, slug ? `/${slug}` : null].filter(Boolean);
      return {
        title: title || slug || 'Untitled Tool',
        subtitle: parts.join(' · '),
      };
    },
  },
});
