import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_WORDPRESS_API_URL || '/wp-json/wp/v2';

export const cmsService = {
  async getPosts() {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts?_embed`);
      return response.data;
    } catch (error) {
      console.error('Error fetching posts:', error);
      return [];
    }
  },

  async getPostBySlug(slug) {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts?slug=${slug}&_embed`);
      return response.data[0] || null;
    } catch (error) {
      console.error(`Error fetching post with slug ${slug}:`, error);
      return null;
    }
  },

  async getProjects() {
    try {
      const response = await axios.get(`${API_BASE_URL}/project?_embed`);
      return response.data;
    } catch (error) {
      console.error('Error fetching projects:', error);
      return [];
    }
  },

  async getProjectBySlug(slug) {
    try {
      const response = await axios.get(`${API_BASE_URL}/project?slug=${slug}&_embed`);
      return response.data[0] || null;
    } catch (error) {
      console.error(`Error fetching project with slug ${slug}:`, error);
      return null;
    }
  }
};
