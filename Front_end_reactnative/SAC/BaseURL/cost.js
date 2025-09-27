import axios from "axios";

import BASE_URL from "../api/api";

// Lấy dữ liệu hiện tại
export const getTransactions = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/costs`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching transactions:", error);
    throw error;
  }
};

// Thêm giao dịch mới
export const addTransaction = async (transaction) => {
  try {
    const response = await axios.post(`${BASE_URL}/costs`, transaction);
    return response.data.data;
  } catch (error) {
    console.error("Error adding transaction:", error);
    throw error;
  }
};

// Hàm xóa toàn bộ giao dịch
export const clearTransactions = async () => {
  try {
    const response = await axios.delete(`${BASE_URL}/costs`);
    console.log("Phản hồi từ API xóa:", response.data); // Kiểm tra phản hồi
    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API xóa giao dịch:", error);
    throw error;
  }
};
