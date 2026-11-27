import { getPostsByAuthorSlug } from "./repositories/posts";

export {
  getAuthors,
  getAuthorById,
  getAuthorBySlug,
  isAuthorIndexable,
  getIndexableAuthors,
} from "./repositories/authors";

export function getAuthorPosts(authorSlug: string) {
  return getPostsByAuthorSlug(authorSlug);
}
