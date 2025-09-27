import axios from "axios";
import BASE_URL from "../api/api";

// getALlPond
export const getALlPond = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/pond`);
    return response.data;
  } catch (error) {
    console.error("Error fetching pond data:", error);
    throw error;
  }
};

// getPondById
export const getPondById = async (pondId) => {
  try {
    const response = await axios.get(`${BASE_URL}/pond/${pondId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching pond data by id:", error);
    throw error;
  }
};

// addNewPond
export const addNewPond = async (pondData) => {
  try {
    const response = await axios.post(`${BASE_URL}/pond`, pondData);
    return response.data;
  } catch (error) {
    console.error("Error adding new pond data:", error);
    throw error;
  }
};

// updatePondById
export const updatePondById = async (pondId, pondData) => {
  try {
    const response = await axios.put(`${BASE_URL}/pond/${pondId}`, pondData);
    return response.data;
  } catch (error) {
    console.error("Error updating pond data by id:", error);
    throw error;
  }
};

// deletePondById
export const deletePondById = async (pondId) => {
  try {
    const response = await axios.delete(`${BASE_URL}/pond/${pondId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting pond data by id:", error);
    throw error;
  }
};

// Hàm gọi API để lấy danh sách ao nuôi
export const fetchPonds = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/ponds`); // Gọi API GET /ponds
    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }
    const data = await response.json(); // Parse dữ liệu JSON
    return data; // Trả về danh sách ao nuôi
  } catch (error) {
    console.error("Lỗi khi fetch dữ liệu ponds:", error);
    throw error; // Ném lỗi ra để xử lý ở nơi sử dụng
  }
};
