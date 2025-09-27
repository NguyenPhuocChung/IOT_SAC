import axios from "axios";
import BASE_URL from "../api/api";
export const getAllDocument = async () => {
  try {
    const response = axios.get(`${BASE_URL}/getALlDocument`);
    return response;
  } catch (error) {
    return error.response;
  }
};
export const getDocumentByID = async (id) => {
  try {
    const response = axios.get(`${BASE_URL}/getDocumentByID/${id}`);
    return response;
  } catch (error) {
    return error.response;
  }
};
export const addDocument = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/addDocument`, data, {
      headers: {
        "Content-Type": "application/json", // Đảm bảo r��ng Content-Type là application/json
      },
    });
    return response;
  } catch (error) {
    return error.response;
  }
};
export const updateDocument = async (id, data) => {
  try {
    const response = await axios.put(`${BASE_URL}/updateDocument/${id}`, data, {
      headers: {
        "Content-Type": "application/json", // Đảm bảo r��ng Content-Type là application/json
      },
    });
    return response;
  } catch (error) {
    return error.response;
  }
};
export const deleteDocument = async (id) => {
  try {
    const response = await axios.delete(`${BASE_URL}/deleteDocument/${id}`);
    return response;
  } catch (error) {
    return error.response;
  }
};
