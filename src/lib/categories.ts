import { getPostsByCategory } from "./repositories/posts";

export {
  getCategories,
  getCategoryById,
  getCategoryBySlug,
  getIndexableCategories,
  getChildCategories,
  getRootCategories,
  isCategoryIndexable,
  getCategoryLastModified,
} from "./repositories/categories";

export function getCategoryPosts(categorySlug: string) {
  return getPostsByCategory(categorySlug);
}
