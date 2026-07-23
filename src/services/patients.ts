import type { AxiosInstance } from "axios";

type PatientsListParams = {
  limit: number;
  offset: number;
  type?: string | null;
};

const defaultPagination: PatientsListParams = {
  limit: 5,
  offset: 0,
};

type ServiceError = {
  status: number;
  statusText: string;
} | null;

export default (httpClient: AxiosInstance) => ({
  getAll: async ({ type, limit, offset }: any = defaultPagination) => {
    const query: any = { limit, offset };
    if (type) {
      query.type = type;
    }
    const response = await httpClient.get("/patients", {
      params: query,
    });
    const { data } = response.data;
    return data;
  },

  getSummary: async () => {
    const response = await httpClient.get("/patients/");
    const { data } = response.data;
    return data;
  },

  create: async (payload: Record<string, unknown>) => {
    const response = await httpClient.post("/patients", payload);
    let error: ServiceError = null;

    if (!response.data) {
      error = {
        status: response.request.status,
        statusText: response.request.statusText,
      };
    }
    return { data: response, error };
  },

  getById: async (id: string) => {
    const response = await httpClient.get(`/patients/${id}`);
    let error: ServiceError = null;

    if (!response.data) {
      error = {
        status: response.request.status,
        statusText: response.request.statusText,
      };
    }
    return { data: response.data, error };
  },

  destroy: async (id: string) => {
    const response = await httpClient.delete(`/patients/${id}`);
    let error: ServiceError = null;

    if (!response.data) {
      error = {
        status: response.request.status,
        statusText: response.request.statusText,
      };
    }
    return { data: response.data, error };
  },

  update: async (id: string, payload: Record<string, unknown>) => {
    const response = await httpClient.put(`/patients/${id}`, payload);
    let error: ServiceError = null;

    if (!response.data) {
      error = {
        status: response.request.status,
        statusText: response.request.statusText,
      };
    }
    return { data: response, error };
  },
});
