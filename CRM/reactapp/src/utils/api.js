const BASE_URL = "https://8080-eddbaeccebaaddfaeacedbcbafbecff.premiumproject.examly.io";

const request = async (method, endpoint = "", data) => {
  const url = `${BASE_URL}${endpoint}`;

  const headers = {
    "Content-Type": "application/json",
  };

  const token = localStorage.getItem("token");
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const options = { method, headers };

  if (data) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`${method} request failed: ${response.status} - ${errorText}`);
  }

  const text = await response.text();
  return text ? JSON.parse(text) : {};
};

export const apiGet = (endpoint) => request("GET", endpoint);
export const apiPost = (endpoint, data) => request("POST", endpoint, data);
export const apiPut = (endpoint, data) => request("PUT", endpoint, data);
export const apiDelete = (endpoint) => request("DELETE", endpoint);
