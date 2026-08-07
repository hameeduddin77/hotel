import axiosClient from "./axiosClient";

export const loginRequest = (payload) =>
  axiosClient.post("/auth/login", payload).then((r) => r.data);

export const registerRequest = (payload) =>
  axiosClient.post("/auth/register", payload).then((r) => r.data);

export const getProfileRequest = () =>
  axiosClient.get("/auth/me").then((r) => r.data);
