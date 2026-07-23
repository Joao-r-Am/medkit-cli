import type { AxiosInstance } from "axios";
import { IAppointment } from "../interfaces/appointment.interface";

export default (httpClient: AxiosInstance) => ({
  getAll: async () => {
    const response = await httpClient.get("/appointments");
    const { data } = response.data;
    return data;
  },

  getOne: async (id: string) => {
    const response = await httpClient.get(`/appointments/${id}`);
    const { data } = response.data;
    return data;
  },

  create: async (info: IAppointment) => {
    const response = await httpClient.post("/appointments", info);
    const { data } = response.data;
    return data;
  },

  update: async (id: string, info: Partial<IAppointment>) => {
    const response = await httpClient.put(`/appointments/${id}`, info);
    const { data } = response.data;
    return data;
  },

  destroy: async (id: string) => {
    const response = await httpClient.delete(`/appointments/${id}`);
    const { data } = response.data;
    return data;
  },
});
