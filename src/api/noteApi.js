import axiosClient from "./axiosClient";

export const getNotes = () => axiosClient.get("/notes");
export const createNote = (data) => axiosClient.post("/notes", data);
export const updateNote = (id, data) => axiosClient.put(`/notes/${id}`, data);
export const deleteNote = (id) => axiosClient.delete(`/notes/${id}`);
