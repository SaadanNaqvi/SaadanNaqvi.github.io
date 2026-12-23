import { getCollection } from 'astro:content'

// Drafts are visible in dev and left out of the built site.
export const getPosts = async () =>
  (await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  )

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
