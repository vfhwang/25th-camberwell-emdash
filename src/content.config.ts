import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sectionPageSchema = z.object({
  title: z.string(),
  tagline: z.string().optional(),
  meetingDay: z.string().optional(),
  meetingTime: z.string().optional(),
  meetingLocation: z.string().optional(),
  showPhotos: z.boolean().optional(),
  joinImages: z.array(z.object({
    photo: z.string(),
    caption: z.string().optional(),
  })).optional(),
  images: z.array(z.object({
    photo: z.string(),
    caption: z.string().optional(),
  })).optional(),
  tableOfContents: z.boolean().optional(),
  showInNav: z.boolean().optional(),
  showContactForm: z.boolean().optional(),
  _template: z.string().optional(),
});

const makeSectionCollection = (slug: string) => defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./src/content/${slug}` }),
  schema: sectionPageSchema,
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    showInNav: z.boolean().default(false),
    showContactForm: z.boolean().optional(),
    images: z.array(z.object({
      photo: z.string(),
      caption: z.string().optional(),
    })).optional(),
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
  cubs: makeSectionCollection('cubs'),
  scouts: makeSectionCollection('scouts'),
  explorers: makeSectionCollection('explorers'),
  pages,
  photos,
  homepage,
};
