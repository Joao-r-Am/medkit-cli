import axios from "axios"
import AuthService from "./auth"
import router from "../router"
import UserService from "./users"
import { setGlobalLoading } from "../store/global"
import PatientService from "./patients"
import { cleanCurrentUser } from "../store/user"
import AppointmentService from "./appointments"
import { enviroment } from "../enviroment"

const httpClient = axios.create({
  baseURL: enviroment.apiBaseUrl,
})

let isRedirecting = false

httpClient.interceptors.request.use((config) => {
  setGlobalLoading(true)
  const token = window.localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

httpClient.interceptors.response.use(
  (response) => {
    setGlobalLoading(false)

    return response
  },
  (error) => {
    const status = error?.response?.status ?? error?.request?.status

    if (status === 0 || status === 500) {
      setGlobalLoading(false)
      throw new Error(error.message)
    }

    if (status === 401) {
      setGlobalLoading(false)
      window.localStorage.removeItem("token")
      window.localStorage.removeItem("user")
      cleanCurrentUser()
      if (!isRedirecting) {
        isRedirecting = true
        router.push({ name: "Auth" })
      }
    }

    setGlobalLoading(false)

    return Promise.reject(error)
  },
)

export default {
  auth: AuthService(httpClient),
  users: UserService(httpClient),
  patients: PatientService(httpClient),
  appointments: AppointmentService(httpClient),
}
