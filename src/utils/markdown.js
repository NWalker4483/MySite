export async function loadMarkdownContent(type, slug) {
  try {
    const files = import.meta.glob('/src/content/**/*.md', { 
      eager: true,
      as: 'raw'
    });
    
    const filePath = `/src/content/${type}/${slug}.md`;
    const content = files[filePath];
    
    if (!content) {
      throw new Error(`File not found: ${filePath}`);
    }

    // Remove frontmatter
    const contentWithoutFrontmatter = content.replace(/^---[\s\S]*?---/, '').trim();
    return contentWithoutFrontmatter;
  } catch (error) {
    console.error(`Error loading ${type} content:`, error);
    return "# Error\nFailed to load content.";
  }
}
