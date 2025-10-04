import axios, {
  type AxiosRequestConfig,
  type AxiosResponse,
  type Method,
} from "axios";

const commonAPI = async <T = any>(
  httpMethod: Method,
  url: string,
  reqBody?: any
): Promise<AxiosResponse<T>> => {
  const token = localStorage.getItem("token");

  const reqConfig: AxiosRequestConfig = {
    method: httpMethod,
    url,
    data: reqBody,
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      "Content-Type": "application/json",
    },
  };

  try {
    const response = await axios(reqConfig);
    return response;
  } catch (error: any) {
    if (error?.response?.status === 403) {
      console.warn("🔐 Token expired or invalid. Logging out...");
      localStorage.removeItem("token");
      localStorage.removeItem("authUser");
      window.location.href = "/login"; // force logout
    }
    throw error.response || error;
  }
};

export default commonAPI;
