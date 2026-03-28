import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const imageArray = z.array(z.object({
  photo: z.string(),
  caption: z.string().optional(),
})).optional();

const join = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/join' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string().optional(),
    meetingDay: z.string().optional(),
    meetingTime: z.string().optional(),
    meetingLocation: z.string().optional(),
    showPhotos: z.boolean().optional(),
    showContactForm: z.boolean().optional(),
    contactFormHeading: z.string().optional(),
    joinImages: imageArray,
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    section: z.enum(['main', 'cubs', 'scouts', 'explorers']).default('main'),
    showContactForm: z.boolean().optional(),
    contactFormHeading: z.string().optional(),
    tableOfContents: z.boolean().optional(),
    images: imageArray,
  }),
});

const photos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/photos' }),
  schema: z.object({
    title: z.string(),
    date: z.string().optional(),
    photo: z.string().optional(),
    link: z.string(),
    sections: z.array(z.enum(['cubs', 'scouts', 'explorers'])).optional(),
  }),
});

const homepage = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/homepage' }),
  schema: z.object({
    tagline: z.string().optional(),
    photosPassword: z.string().optional(),
    showAlumniForm: z.boolean().optional(),
    images: z.array(z.object({
      photo: z.string().optional(),
      caption: z.string().optional(),
      order: z.number().optional(),
    })).optional(),
  }),
});

export const collections = {
  join,
  pages,
  photos,
  homepage,
};
