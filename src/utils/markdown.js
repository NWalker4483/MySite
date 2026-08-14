import { cmsService } from '../services/cms';

export async function loadMarkdownContent(type, slug) {
  try {
    let item = null;
    if (type === 'projects' || type === 'project') {
      item = await cmsService.getProjectBySlug(slug);
    } else {
      item = await cmsService.getPostBySlug(slug);
    }

    if (!item || !item.content) {
      throw new Error(`${type} content not found for slug: ${slug}`);
    }

    return item.content.rendered;
  } catch (error) {
    console.error(`Error loading ${type} content:`, error);
    return "<h1>Content Not Found</h1><p>The requested content could not be loaded.</p>";
  }
}
