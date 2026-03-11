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
      {
        name: 'photos',
        label: 'Photos',
        path: 'src/content/photos',
        format: 'md',
        match: { include: 'index' },
        fields: [
          {
            type: 'object',
            name: 'items',
            label: 'Albums',
            list: true,
            ui: {
              itemProps: (item: { title?: string }) => ({ label: item.title }),
            },
            fields: [
              { type: 'string', name: 'title', label: 'Title', required: true },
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
    ],
  },
});
