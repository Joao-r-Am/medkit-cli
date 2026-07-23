import type { AxiosInstance } from "axios";

export default (httpClient: AxiosInstance) => ({
  getMe: async () => {
    const response =
      (await httpClient.get("/users/me")) ??
      (await JSON.parse(localStorage.getItem("user") as any));

    return {
      data: response.data,
    };
  },
  generateApiKey: async () => {
    const response = await httpClient.post("/users/me/apikey");

    return {
      data: response.data,
    };
  },
});
