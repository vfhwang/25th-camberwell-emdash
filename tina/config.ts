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
      {
        name: 'section',
        label: 'Sections',
        path: 'src/content/sections',
        format: 'md',
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Title',
            isTitle: true,
            required: true,
          },
          {
            type: 'string',
            name: 'tagline',
            label: 'Tagline',
          },
          {
            type: 'string',
            name: 'ageRange',
            label: 'Age Range',
            required: true,
          },
          {
            type: 'string',
            name: 'meetingDay',
            label: 'Meeting Day',
          },
          {
            type: 'string',
            name: 'meetingTime',
            label: 'Meeting Time',
          },
          {
            type: 'string',
            name: 'meetingLocation',
            label: 'Meeting Location',
          },
          {
            type: 'string',
            name: 'contactEmail',
            label: 'Contact Email',
          },
          {
            type: 'boolean',
            name: 'showPhotos',
            label: 'Show Photos page',
          },
          {
            type: 'object',
            name: 'joinImages',
            label: 'Join Page Images',
            list: true,
            fields: [
              { type: 'image', name: 'photo', label: 'Photo' },
              { type: 'string', name: 'caption', label: 'Caption' },
            ],
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Body',
            isBody: true,
          },
        ],
      },
      {
        name: 'page',
        label: 'Pages',
        path: 'src/content/pages',
        format: 'md',
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'boolean', name: 'showInNav', label: 'Show on homepage' },
          { type: 'rich-text', name: 'body', label: 'Body', isBody: true },
        ],
      },
      {
        name: 'homepageImages',
        label: 'Homepage Images',
        path: 'src/content/homepageImages',
        format: 'json',
        ui: {
          filename: {
            readonly: false,
            slugify: (values: { caption?: string }) =>
              values.caption
                ? values.caption.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                : 'image',
          },
        },
        fields: [
          { type: 'image', name: 'photo', label: 'Photo' },
          { type: 'string', name: 'caption', label: 'Caption' },
          { type: 'number', name: 'order', label: 'Order' },
        ],
      },
      {
        name: 'homepage',
        label: 'Homepage',
        path: 'src/content/homepage',
        format: 'json',
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => '/',
        },
        fields: [
          { type: 'string', name: 'tagline', label: 'Tagline' },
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
