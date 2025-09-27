import axios from "axios";
import BASE_URL from "../api/api";
export const register = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/register`, data, {
      headers: {
        "Content-Type": "application/json", // Đảm bảo rằng Content-Type là application/json
      },
    });

    return response;
  } catch (error) {
    return error.response;
  }
};
export const login = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/login`, data, {
      headers: {
        "Content-Type": "application/json", // Đảm bảo rằng Content-Type là application/json
      },
    });
    console.log("====================================");
    console.log(BASE_URL + "/login");
    console.log("====================================");
    return response;
  } catch (error) {
    return error.response;
  }
};
export const sendOTP = async (email) => {
  try {
    console.log("====================================");
    console.log(email);
    console.log("====================================");
    const codeOtp = await axios.post(`${BASE_URL}/sendOtp/${email}`);
    return codeOtp;
  } catch (error) {
    return error.codeOtp;
  }
};
export const verify = async (code) => {
  console.log("====================================");
  console.log("hehe", code);
  console.log("====================================");
  try {
    const response = axios.post(`${BASE_URL}/verify/${code}`);
    return response;
  } catch (error) {
    return error.response;
  }
};
export const loginByGoogle = async () => {
  try {
    const response = axios.post(`${BASE_URL}/loginByGoogle`);
    return response;
  } catch (error) {
    return error.response;
  }
};
export const registerByGoogle = async () => {
  try {
    const response = axios.post(`${BASE_URL}/registerByGoogle`);
    return response;
  } catch (error) {
    return error.response;
  }
};
//change password by email
export const changePasswordByEmail = async (data) => {
  console.log("====================================");
  console.log(data);
  console.log("====================================");
  try {
    const response = await axios.put(`${BASE_URL}/changePasswordByEmail`, data);
    return response;
  } catch (error) {
    return error.response;
  }
};
