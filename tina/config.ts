import { defineConfig } from 'tinacms';

export default defineConfig({
  branch: process.env.HEAD ?? process.env.GITHUB_REF_NAME ?? 'main',
  clientId: process.env.TINA_PUBLIC_CLIENT_ID ?? '',
  token: process.env.TINA_TOKEN ?? '',

  search: {
    tina: {
      indexerToken: process.env.TINA_SEARCH_TOKEN,
      stopwordLanguages: ['eng'],
    },
  },

  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },

  media: {
    tina: {
      mediaRoot: 'images',
      publicFolder: 'public',
    },
  },

  schema: {
    collections: [
      ...(['cubs', 'scouts', 'explorers'] as const).map((slug) => {
        const label = slug.charAt(0).toUpperCase() + slug.slice(1);
        return {
          name: slug,
          label,
          path: `src/content/${slug}`,
          format: 'md' as const,
          ui: {
            filename: {
              readonly: false,
              slugify: (values: { title?: string }) =>
                values.title
                  ? values.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                  : 'page',
            },
          },
          templates: [
            {
              name: 'joinPage',
              label: `Join ${label} (main page)`,
              fields: [
                { type: 'string' as const, name: 'title', label: 'Title', isTitle: true, required: true },
                { type: 'string' as const, name: 'tagline', label: 'Tagline' },
                { type: 'string' as const, name: 'meetingDay', label: 'Meeting Day' },
                { type: 'string' as const, name: 'meetingTime', label: 'Meeting Time' },
                { type: 'string' as const, name: 'meetingLocation', label: 'Meeting Location' },
                { type: 'boolean' as const, name: 'showPhotos', label: 'Show Photos page' },
                { type: 'boolean' as const, name: 'showContactForm', label: 'Show contact form' },
                { type: 'string' as const, name: 'contactFormHeading', label: 'Contact form heading' },
                {
                  type: 'object' as const,
                  name: 'joinImages',
                  label: 'Join Page Images',
                  list: true,
                  fields: [
                    { type: 'image' as const, name: 'photo', label: 'Photo' },
                    { type: 'string' as const, name: 'caption', label: 'Caption' },
                  ],
                },
                { type: 'rich-text' as const, name: 'body', label: 'Body', isBody: true },
              ],
            },
            {
              name: 'subPage',
              label: 'Page',
              fields: [
                { type: 'string' as const, name: 'title', label: 'Title', isTitle: true, required: true },
                { type: 'boolean' as const, name: 'tableOfContents', label: 'Table of contents' },
                { type: 'boolean' as const, name: 'showContactForm', label: 'Show contact form' },
                { type: 'string' as const, name: 'contactFormHeading', label: 'Contact form heading' },
                {
                  type: 'object' as const,
                  name: 'images',
                  label: 'Images',
                  list: true,
                  fields: [
                    { type: 'image' as const, name: 'photo', label: 'Photo' },
                    { type: 'string' as const, name: 'caption', label: 'Caption' },
                  ],
                },
                { type: 'rich-text' as const, name: 'body', label: 'Body', isBody: true },
              ],
            },
          ],
        };
      }),
      {
        name: 'page',
        label: 'Pages',
        path: 'src/content/pages',
        format: 'md',
        ui: {
          filename: {
            readonly: false,
            slugify: (values: { title?: string }) =>
              values.title
                ? values.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                : 'page',
          },
        },
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'boolean', name: 'showInNav', label: 'Show on homepage' },
          { type: 'boolean', name: 'showContactForm', label: 'Show contact form' },
          { type: 'string', name: 'contactFormHeading', label: 'Contact form heading' },
          {
            type: 'object',
            name: 'images',
            label: 'Images',
            list: true,
            fields: [
              { type: 'image', name: 'photo', label: 'Photo' },
              { type: 'string', name: 'caption', label: 'Caption' },
            ],
          },
          { type: 'rich-text', name: 'body', label: 'Body', isBody: true },
        ],
      },
      {
        name: 'homepage',
        label: 'Configuration',
        path: 'src/content/homepage',
        format: 'md',
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          { type: 'string', name: 'tagline', label: 'Tagline' },
          {
            type: 'string',
            name: 'photosPassword',
            label: 'Photos page password',
            description: 'If set, visitors must enter this password to view the photos page. Leave blank for no password.',
          },
          { type: 'boolean', name: 'showAlumniForm', label: 'Show alumni newsletter form' },
          {
            type: 'object',
            name: 'images',
            label: 'Carousel Images',
            list: true,
            fields: [
              { type: 'image', name: 'photo', label: 'Photo' },
              { type: 'string', name: 'caption', label: 'Caption' },
              { type: 'number', name: 'order', label: 'Order' },
            ],
          },
          { type: 'rich-text', name: 'body', label: 'Homepage Body', isBody: true },
        ],
      },
      {
        name: 'photos',
        label: 'Photo Albums',
        path: 'src/content/photos',
        format: 'md',
        ui: {
          filename: {
            readonly: false,
            slugify: (values: { title?: string }) =>
              values.title
                ? values.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                : 'album',
          },
        },
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'datetime', name: 'date', label: 'Date', ui: { defaultValue: () => new Date().toISOString() } },
          { type: 'image', name: 'photo', label: 'Cover Photo' },
          { type: 'string', name: 'link', label: 'External Album URL', required: true },
          {
            type: 'string',
            name: 'sections',
            label: 'Sections',
            list: true,
            options: [
              { value: 'cubs', label: 'Cubs' },
              { value: 'scouts', label: 'Scouts' },
              { value: 'explorers', label: 'Explorers' },
            ],
          },
        ],
      },
    ],
  },
});
