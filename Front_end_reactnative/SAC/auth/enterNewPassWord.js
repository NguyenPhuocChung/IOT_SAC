import { useRoute } from "@react-navigation/native";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { showMessage } from "react-native-flash-message";
import { changePasswordByEmail } from "../BaseURL/baseURL";

const ResetPasswordScreen = ({ navigation }) => {
  const routes = useRoute();
  const { email } = routes.params;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Kiểm tra mật khẩu hợp lệ
  const isValidPassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*]/.test(password);

    return (
      password.length >= minLength &&
      hasUpperCase &&
      hasLowerCase &&
      hasNumber &&
      hasSpecialChar
    );
  };

  // Hàm xử lý khi nhấn "Đặt lại mật khẩu"
  const handleResetPassword = () => {
    if (password === "" || confirmPassword === "") {
      showMessage({
        message: "Thông báo",
        type: "danger",
        description: "Vui lòng nhập đầy đủ các trường!",
        icon: "danger",
      });
    } else if (!isValidPassword(password)) {
      showMessage({
        message: "Thông báo",
        type: "danger",
        description:
          "Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt!",
        icon: "danger",
      });
    } else if (password !== confirmPassword) {
      showMessage({
        message: "Thông báo",
        type: "danger",
        description: "Mật khẩu xác nhận không khớp!",
        icon: "danger",
      });
    } else {
      changePassword();
      // Điều hướng người dùng trở về màn hình đăng nhập
    }
  };
  const changePassword = async () => {
    const data = {
      email: email,
      newPassword: password,
    };
    try {
      const response = await changePasswordByEmail(data);
      console.log("Phản hồi từ API đ��i mật khẩu:", response.data); // Kiểm tra phản hồi
      if (response.status == 200) {
        showMessage({
          message: "Thông báo",
          type: "success",
          description: "Đổi mật khẩu thành công!",
          icon: "success",
        });
        navigation.navigate("Đăng nhập");
      } else {
        showMessage({
          message: "Thông báo",
          type: "danger",
          description: "Đã xảy ra lỗi khi đặt lại mật khẩu!",
          icon: "danger",
        });
      }
    } catch (error) {
      console.error("Đặt lại mật khẩu thất bại:", error);
      showMessage({
        message: "Thông báo",
        type: "danger",
        description: "Đã xảy ra lỗi không mong muốn!",
        icon: "danger",
      });
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đặt Lại Mật Khẩu</Text>
      <Text style={styles.subtitle}>
        Nhập mật khẩu mới và xác nhận mật khẩu của bạn
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập mật khẩu mới"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        style={styles.input}
        placeholder="Xác nhận mật khẩu"
        secureTextEntry={true}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />
      <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
        <Text style={styles.buttonText}>Đặt lại mật khẩu</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: "100%",
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default ResetPasswordScreen;
