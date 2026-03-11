import { defineConfig } from 'tinacms';

export default defineConfig({
  branch: process.env.HEAD ?? process.env.GITHUB_REF_NAME ?? 'main',
  clientId: process.env.TINA_PUBLIC_CLIENT_ID ?? '',
  token: process.env.TINA_TOKEN ?? '',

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
          { type: 'boolean', name: 'showInNav', label: 'Show in navigation' },
          { type: 'rich-text', name: 'body', label: 'Body', isBody: true },
        ],
      },
    ],
  },
});
