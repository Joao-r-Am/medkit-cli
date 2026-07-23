import type { AxiosInstance } from "axios";

type AuthError = {
  status: number;
  statusText: string;
} | null;

type RegisterPayload = {
  name: string;
  lastname: string;
  especialty_area: string;
  username: string;
  email: string;
  access_type: number;
  password: string;
  phone: string;
  cnpjf: string;
};

type LoginPayload = {
  email: string;
  password: string;
};
//TODO:  tratar para quando o token expiirar
export default (httpClient: AxiosInstance) => ({
  register: async ({
    name,
    lastname,
    especialty_area,
    username,
    email,
    access_type,
    password,
    phone,
    cnpjf,
  }: RegisterPayload) => {
    const response = await httpClient.post("/auth/register", {
      name,
      lastname,
      especialty_area,
      username,
      email,
      access_type,
      password,
      phone,
      cnpjf,
    });
    let error: AuthError = null;

    if (!response.data) {
      error = {
        status: response.request.status,
        statusText: response.request.statusText,
      };
    }
    return {
      data: response,
      error,
    };
  },

  login: async ({ email, password }: LoginPayload) => {
    const response = await httpClient.post("/auth/login", {
      identificator: email,
      password,
    });
    let error: AuthError = null;

    if (!response.data) {
      error = {
        status: response.request.status,
        statusText: response.request.statusText,
      };
    }
    return {
      data: response,
      error,
    };
  },
});
