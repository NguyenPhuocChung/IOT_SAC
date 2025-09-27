import CheckBox from "expo-checkbox";
import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { showMessage } from "react-native-flash-message";
import Icon from "react-native-vector-icons/MaterialIcons"; // Import thư viện icon
import { sendOTP } from "../BaseURL/baseURL";
import main from "../stylesheet/main";
export default function Register({ navigation }) {
  const [username, setUsername] = useState("");
  const [numberPhone, setNumberPhone] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [rememberMe, setRememberMe] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [showPasswords, setShowPasswords] = useState(true);
  const [showConfirmPasswords, setConfirmShowPasswords] = useState(true);

  const numberPhoneRegex =
    /^(?:\+?(\d{1,3}))?[-. \/]?\(?\d{1,4}\)?[-. \/]?\d{1,4}[-. \/]?\d{1,4}[-. \/]?\d{1,4}$/;
  const passwordRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleConfirmForm = () => {
    if (username == "" || numberPhone == "" || password == "" || email == "") {
      showMessage({
        message: "Thông báo",
        description: "Vui lòng điền đầy đủ thông tin!",
        type: "danger", // Loại thông báo: success | danger | info | warning
        icon: "danger", // Icon hiển thị
      });
    } else if (!numberPhoneRegex.test(numberPhone)) {
      showMessage({
        message: "Thông báo",
        description: "Số điện thoại không hơp lệ!",
        type: "danger", // Loại thông báo: success | danger | info | warning
        icon: "danger", // Icon hiển thị
      });
    } else if (!isValidEmail.test(email)) {
      showMessage({
        message: "Thông báo",
        description: "Email không hơp lệ!",
        type: "danger", // Loại thông báo: success | danger | info | warning
        icon: "danger", // Icon hiển thị
      });
    } else if (password != confirmPassword) {
      showMessage({
        message: "Thông báo",
        description: "Mật khẩu xác nhận không trùng khớp!",
        type: "danger", // Loại thông báo: success | danger | info | warning
        icon: "danger", // Icon hiển thị
      });
    } else if (!passwordRegex.test(password)) {
      showMessage({
        message: "Thông báo",
        description:
          "Mật khẩu phải có ít nhất 8 ký tự, 1 chữ cái, 1 số và 1 ký tự đặc biệt!",
        type: "danger", // Loại thông báo: success | danger | info | warning
        icon: "danger", // Icon hiển thị
      });
    } else {
      handleRegister();
    }
  };

  const handleRegister = async () => {
    try {
      const senOtp = await sendOTP(numberPhone);
      // Kiểm tra phản hồi từ serve4
      if (senOtp && senOtp.status === 200) {
        console.log("OTP sent:", senOtp);
        // Điều hướng sang màn hình xác thực
        navigation.navigate("Verify", numberPhone, password, username);
      } else {
        // Thông báo lỗi nếu đăng ký thất bại
        showMessage({
          message: "Thông báo",
          description:
            response?.message || "Đăng ký thất bại! Vui lòng thử lại.",
          type: "danger", // success | danger | info | warning
          icon: "danger", // Icon hiển thị
        });
      }
    } catch (error) {
      // Hiển thị thông báo lỗi
      showMessage({
        message: "Lỗi",
        description: error?.message || "Đã xảy ra lỗi không mong muốn!",
        type: "danger",
        icon: "danger",
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image source={require("../img/logo.jpg")} style={styles.logo} />
      </View>
      <Text style={styles.title}>Tôm khỏe, nhà nông thịnh vượng!</Text>
      <Text style={styles.subtitle}>Đăng ký</Text>
      <View style={styles.form}>
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Họ và tên"
          style={styles.input}
        />
        <TextInput
          value={numberPhone}
          onChangeText={setNumberPhone}
          placeholder="Số điện thoại"
          style={styles.input}
        />
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          style={styles.input}
        />
        <View>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Mật khẩu"
            secureTextEntry={showPasswords}
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.showPasswordButton}
            onPress={() => setShowPasswords(!showPasswords)}
          >
            <Icon
              name={!showPasswords ? "visibility" : "visibility-off"}
              size={24}
              color="red"
            />
          </TouchableOpacity>
        </View>
        <View>
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Nhập lại mật khẩu"
            secureTextEntry={showConfirmPasswords}
            style={styles.input}
          />
          <TouchableOpacity
            style={styles.showPasswordButton}
            onPress={() => setConfirmShowPasswords(!showConfirmPasswords)}
          >
            <Icon
              name={!showConfirmPasswords ? "visibility" : "visibility-off"}
              size={24}
              color="red"
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.button} onPress={handleConfirmForm}>
          <Text style={styles.buttonText}>ĐĂNG KÝ</Text>
        </TouchableOpacity>
        <View style={[styles.rememberContainer, main.displayFlex]}>
          <View style={[main.displayFlex]}>
            <CheckBox
              value={rememberMe}
              onValueChange={setRememberMe}
              boxType="square" // Hình dạng của hộp (chỉ trên iOS)
              style={styles.checkbox}
            />
            <Text style={styles.checkboxLabel}>Ghi nhớ mật khẩu</Text>
          </View>
        </View>
        <View style={main.displayFlex}>
          <View style={main.line}></View>
          <Text style={styles.orText}>HOẶC</Text>
          <View style={main.line}></View>
        </View>
        {/* <TouchableOpacity
          onPressIn={() => setIsPressed(true)} // Bắt đầu nhấn
          onPressOut={() => setIsPressed(false)} // Khi thả nút
          style={[styles.googleButton, isPressed && styles.pressed]}
        >
          <Image
            source={require("../img/google.png")}
            style={styles.googleLogo}
          />
          <Text style={styles.googleButtonText}>Đăng ký bằng Google</Text>
        </TouchableOpacity> */}
        <View style={[main.displayFlex, main.justifyContentCenter]}>
          <Text style={styles.signupText}>Bạn đã có tài khoản ? </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Đăng nhập");
            }}
            style={styles.signupLink}
          >
            <Text>Đăng nhập</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  logoContainer: {
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  title: {
    textAlign: "center",
    color: "#2B6CB0", // blue
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  subtitle: {
    textAlign: "center",
    color: "#2B6CB0", // blue
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  form: {
    width: "80%",
    padding: 20,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#CBD5E0",
    borderRadius: 5,
    position: "relative",
  },
  button: {
    backgroundColor: "#2DA0FA", // blue
    padding: 12,
    borderRadius: 5,
    marginBottom: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  rememberContainer: {
    marginBottom: 16,
    gap: 10,
  },
  checkbox: {
    marginRight: 8,
  },
  checkboxLabel: {
    fontSize: 14,
  },
  forgotPassword: {
    marginLeft: "auto",
    color: "#2B6CB0", // blue
    fontSize: 14,
  },
  orText: {
    marginVertical: 16,
    marginHorizontal: 10,
    color: "#A0AEC0", // light gray
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#FFFFFF",
    backgroundColor: "#F8F8FF",
    padding: 12,
    borderRadius: 4,
    marginBottom: 16,
    justifyContent: "center",
  },
  pressed: {
    opacity: 1,
  },
  googleLogo: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  googleButtonText: {
    color: "black", // dark gray
  },
  signupText: {
    fontSize: 14,
    color: "#A0AEC0", // light gray
  },
  signupLink: {
    color: "#2B6CB0", // blue
  },
  showPasswordButton: {
    position: "absolute",
    left: 240,
    top: 10,
  },
});
