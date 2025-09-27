import axios from "axios";

import BASE_URL from "../api/api";

// Cập nhật mật khẩu
export const updatePassword1 = async (userData) => {
  try {
    if (
      !userData ||
      !userData.currentPassword ||
      !userData.newPassword ||
      !userData.confirmPassword
    ) {
      throw new Error("Dữ liệu không hợp lệ.");
    }

    const response = await axios.put(`${BASE_URL}/change-password`, userData, {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || "Đã có lỗi xảy ra.";
    throw new Error(errorMessage);
  }
};

// Lấy thông tin cá nhân
export const getUserProfile = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/account`, {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    throw new Error("Không thể lấy thông tin cá nhân.");
  }
};

// Cập nhật thông tin cá nhân
export const updateUserProfile = async (profileData) => {
  try {
    const response = await axios.put(`${BASE_URL}/account`, profileData, {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || "Cập nhật thất bại.";
    throw new Error(errorMessage);
  }
};

// Kiểm tra email tồn tại
export const checkEmailExists = async (email) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/check-email-exists`,
      { email },
      { headers: { "Content-Type": "application/json" } }
    );

    return response.data.exists;
  } catch (error) {
    throw new Error("Lỗi khi kiểm tra email");
  }
};

// Gửi OTP
export const sendEmailOTP = async (email) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/send-otp`,
      { email },
      { headers: { "Content-Type": "application/json" } }
    );

    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || "Không thể gửi OTP.";
    throw new Error(errorMessage);
  }
};

// Xác minh OTP
export const handleVerify = async (otp, email) => {
  try {
    if (otp.length !== 6) {
      return { success: false, message: "Please enter a valid OTP." };
    }

    const response = await axios.post(
      `${BASE_URL}/verify-otp`,
      { otp, email },
      { headers: { "Content-Type": "application/json" } }
    );

    if (response.data.success) {
      return {
        success: true,
        message: response.data.message || "Email updated successfully!",
      };
    } else {
      return {
        success: false,
        message: response.data.message || "OTP verification failed.",
      };
    }
  } catch (error) {
    const errorMessage =
      error.response?.data?.message || "There was an issue verifying OTP.";
    return { success: false, message: errorMessage };
  }
};

// Xóa tài khoản người dùng
export const deleteUserAccount = async () => {
  try {
    const response = await axios.delete(`${BASE_URL}/delete-account`, {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    throw new Error("Không thể xóa tài khoản.");
  }
};
