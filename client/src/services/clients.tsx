import { api } from "./apiConfig";

interface CakeClient {
  name: string,
  email: string,
  phone_number: string,
  servings: string,
  date_needed: string,
  cake_finish: string,
  delivery_method: string,
  address: string,
  s3?: string[]
}

interface ErrorLog {
  error_message: string,
}

export const createCakeClient = async (post: CakeClient) => {
  try {
    const response = await api.post(`/cake-clients`, post);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getCakeClients = async () => {
  try {
    const responce = await api.get("/cake-clients");
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const getCakeClient = async (id: string) => {
  try {
    const response = await api.get(`/cake-clients/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const updateCakeClient = async (id: string, body: CakeClient) => {
  try {
    const responce = await api.put(`cake-clients/${id}`, body);
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const deleteCakeClient = async (id: string) => {
  try {
    const response = await api.delete(`/cake-clients/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

///////////////////////////////////////////////////////////

interface CookieClient {
  name: string,
  email: string,
  phone_number: string,
  servings: string,
  count: string,
  date_needed: string,
  delivery_method: string,
  address: string,
  s3: string[]
}

export const createCookieClient = async (post: CookieClient) => {
  try {
    const response = await api.post(`/cookie-clients`, post);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const getCookieClients = async () => {
  try {
    const responce = await api.get("/cookie-clients");
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const getCookieClient = async (id: string) => {
  try {
    const response = await api.get(`/cookie-clients/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const updateCookieClient = async (id: string, body: CookieClient) => {
  try {
    const responce = await api.put(`cookie-clients/${id}`, body);
    return responce.data;
  } catch (error) {
    throw error
  }
};

export const deleteCookieClient = async (id: string) => {
  try {
    const response = await api.delete(`/cookie-clients/${id}`);
    return response.data;
  } catch (error) {
    throw error
  }
};

export const errorLog = async (message: ErrorLog) => {
  try {
    const response = await api.post('/error-logs/', message);
    return response.data;
  } catch (error) {
    throw error;
  }
};
