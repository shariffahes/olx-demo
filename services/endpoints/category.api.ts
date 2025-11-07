import api from "../api";

export const getCategories = async () => {
  return api.get('/categories');
}

export const getCategoryFields = async (filters: Record<string, any> = {}) => {
  let queryParams = '';
  const keys = Object.keys(filters);
  if (keys.length > 0) {
    queryParams = `?${keys.map(key => `${key}=${filters[key]}`).join('&')}`
  }
  return api.get(`/categoryFields${queryParams}`);
}
