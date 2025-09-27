import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { showMessage } from "react-native-flash-message";
import { sendOTP } from "../BaseURL/baseURL";

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleEnterEmail = () => {
    if (email === "") {
      showMessage({
        message: "Thông báo",
        type: "danger",
        description: "Vui lòng nhập email!",
        icon: "danger",
      });
    } else if (isValidEmail.test(email)) {
      sendOtpToEmail(email);
      navigation.navigate("Verify", { email });
    } else {
      showMessage({
        message: "Thông báo",
        type: "danger",
        description: "Email không hợp lệ!",
        icon: "danger",
      });
    }
  };

  const sendOtpToEmail = async () => {
    try {
      const response = await sendOTP(email);
      if (response.status === 200) {
        showMessage({
          message: "Thông báo",
          type: "success",
          description: "Mã xác thực đã được gửi qua email!",
          icon: "success",
        });
      } else {
        showMessage({
          message: "Thông báo",
          type: "danger",
          description: "Đã xảy ra lỗi không mong muốn!",
          icon: "danger",
        });
      }
    } catch (error) {
      showMessage({
        message: "Thông báo",
        type: "danger",
        description: "Không thể gửi mã xác thực!",
        icon: "danger",
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quên Mật Khẩu</Text>
      <Text style={styles.subtitle}>
        Nhập email của bạn để đặt lại mật khẩu
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập email của bạn"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TouchableOpacity style={styles.button} onPress={handleEnterEmail}>
        <Text style={styles.buttonText}>Gửi</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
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

export default ForgotPasswordScreen;
