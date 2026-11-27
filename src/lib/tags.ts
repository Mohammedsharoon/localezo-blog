/**
 * Tags are internal taxonomy only.
 * There are no public tag archive routes, and tags are never added to the
 * sitemap. They are supporting subtopics, not primary clusters. They support
 * related-post calculation and future content clustering.
 */
export {
  getTags,
  getTagById,
  getTagBySlug,
  getIndexableTags,
  getPostsByTagSlug,
} from "./repositories/tags";
