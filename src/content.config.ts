import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const site = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/site' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional()
  })
});

const sections = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sections' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional()
  })
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
  })
});

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    weight: z.number().optional(),
    location: z.string().optional(),
    holes: z.number().optional(),
    // UDisc star rating (0-5), copied by hand from the course's UDisc page
    udisc_rating: z.number().min(0).max(5).optional(),
    udisc_link: z.string().optional(),
    // Other places to learn about the course
    website: z.string().url().optional(),
    facebook_link: z.string().url().optional(),
    dgcr_link: z.string().url().optional(), // Disc Golf Course Review
    pdga_link: z.string().url().optional(),
    image: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    // Course record boards (Singles, Doubles, ...). Each gets a page at
    // /courses/<course>/records/<format>/ built from the JSON at `url`.
    records: z
      .array(
        z.object({
          format: z.string(),
          url: z.string(),
          // Optional: only show ranks up to this number (e.g. 30 = "Top 30")
          limit: z.number().optional(),
          // How the board is ranked, limited, and first sorted: by score relative to par (the
          // default), or by PDGA round rating, for courses whose layouts vary too much for
          // scores to compare
          rank_by: z.enum(['score', 'rating']).optional()
        })
      )
      .optional()
  })
});

// Local clubs and course memberships, listed in their own sections on the Clubs page.
// A course membership stands on its own here: it isn't linked to the course's entry.
const clubs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/clubs' }),
  schema: z.object({
    name: z.string(),
    type: z.enum(['club', 'course-membership']).default('club'),
    weight: z.number().optional(),
    location: z.string().optional(),
    facebook_link: z.string().url().optional(),
    // Where players sign up for a club membership
    registration_link: z.string().url().optional(),
    website: z.string().url().optional()
  })
});

const socials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/socials' }),
  schema: z.object({
    title: z.string(),
    link: z.string(),
    weight: z.number().optional(),
    icon: z.enum(['facebook', 'instagram', 'discord']).optional()
  })
});

export const collections = { site, sections, news, courses, clubs, socials };
