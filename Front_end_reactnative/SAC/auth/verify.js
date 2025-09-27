import { useRoute } from "@react-navigation/native";
import React, { useRef, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { showMessage } from "react-native-flash-message";
import { sendOTP, verify } from "../BaseURL/baseURL";
import main from "../stylesheet/main";

export default function Verify({ navigation }) {
  const routes = useRoute();
  const { email } = routes.params;
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState(false); // Trạng thái lỗi nhập mã
  const inputRefs = useRef([...Array(6)].map(() => React.createRef()));

  // Xử lý thay đổi input
  const handleInputChange = (text, index) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);
    setError(false); // Reset trạng thái lỗi khi người dùng nhập

    if (text && index < 5) {
      inputRefs.current[index + 1].current.focus(); // Chuyển focus sang ô tiếp theo
    } else if (!text && index > 0) {
      inputRefs.current[index - 1].current.focus(); // Chuyển focus về ô trước đó
    }
  };

  // Gửi lại OTP
  const resendOTP = async () => {
    try {
      const senOtp = await sendOTP(email);
      if (senOtp && senOtp.status === 200) {
        showMessage({
          message: "Thông báo",
          description: "OTP đã được gửi lại qua Email!",
          type: "success",
        });
      } else {
        throw new Error("Lỗi không mong muốn!");
      }
    } catch (error) {
      showMessage({
        message: "Lỗi",
        description: error.message || "Đã xảy ra lỗi không mong muốn!",
        type: "danger",
      });
    }
  };

  // Xác nhận OTP
  const verifyOTP = async () => {
    const otpCode = code.join("");
    if (otpCode.length !== 6) {
      setError(true); // Hiển thị lỗi nhập không đủ 6 số
      showMessage({
        message: "Lỗi",
        description: "Vui lòng nhập đủ 6 số để xác nhận!",
        type: "danger",
      });
      return;
    }

    try {
      console.log("====================================");
      console.log(otpCode);
      console.log("====================================");
      const response = await verify(otpCode);
      if (response && response.status === 200) {
        navigation.navigate("newPassWord", { email });
      } else {
        showMessage({
          message: "Thông báo",
          description: response?.message || "Mã xác nhận không đúng!",
          type: "danger",
        });
      }
    } catch (error) {
      showMessage({
        message: "Lỗi",
        description: error?.message || "Đã xảy ra lỗi không mong muốn!",
        type: "danger",
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={main.logoContainer}>
        <Image source={require("../img/logo.jpg")} style={main.logo} />
      </View>
      <Text style={styles.instructionText}>
        Vui lòng nhập mã xác nhận, chúng tôi đã gửi cho bạn qua SMS!
      </Text>
      <View style={styles.inputContainer}>
        {code.map((digit, index) => (
          <TextInput
            key={index}
            ref={inputRefs.current[index]}
            style={[styles.input, error && styles.inputError]} // Đổi màu input khi lỗi
            maxLength={1}
            keyboardType="numeric"
            value={digit}
            onChangeText={(text) => handleInputChange(text, index)}
            autoFocus={index === 0}
          />
        ))}
      </View>
      <TouchableOpacity style={styles.button} onPress={verifyOTP}>
        <Text style={styles.buttonText}>Xác nhận</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.notOtp} onPress={resendOTP}>
        <Text style={styles.notOtpText}>Chưa nhận được mã xác nhận</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    position: "relative",
  },
  instructionText: {
    color: "black",
    marginBottom: 20,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    width: 50,
    height: 50,
    margin: 5,
    borderWidth: 2,
    borderColor: "#2DA0FA",
    borderRadius: 5,
    textAlign: "center",
    fontSize: 24,
    backgroundColor: "white",
    color: "#333",
  },
  inputError: {
    borderColor: "red", // Đổi màu viền khi lỗi
  },
  button: {
    backgroundColor: "#2DA0FA",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  notOtp: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    position: "absolute",
    bottom: 20,
  },
  notOtpText: {
    color: "#2DA0FA",
    fontSize: 16,
    fontStyle: "italic",
    textDecorationLine: "underline",
  },
});
