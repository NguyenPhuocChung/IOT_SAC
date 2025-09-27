import AsyncStorage from "@react-native-async-storage/async-storage";
import * as AuthSession from "expo-auth-session";
import CheckBox from "expo-checkbox";
import React, { useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { showMessage } from "react-native-flash-message";
import Icon from "react-native-vector-icons/MaterialIcons";
import { login } from "../BaseURL/baseURL";
import { getALlPond } from "../BaseURL/pond";
import main from "../stylesheet/main";

export default function Login({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const GOOGLE_CLIENT_ID =
    "845916821530-69j7ig9a2ivrva6lcaqepop2jluo5tn5.apps.googleusercontent.com";
  const REDIRECT_URI = "http://localhost:5000/auth/google/callback"; // URL Backend

  // Regext test password
  const isValidPassword = (password) => {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  };

  // Show message helper function
  const showError = (message, description) => {
    showMessage({
      message,
      description,
      type: "danger",
      icon: "danger",
    });
  };

  // Test username and password if true login
  const handleEnterForm = () => {
    if (username === "" || password === "") {
      showError("Thông báo", "Vui lòng nhập tên đăng nhập và mật khẩu!");
    } else if (!isValidPassword(password)) {
      showError(
        "Thông báo",
        "Mật khẩu phải có ít nhất 8 kí tự, bao gồm chữ hoa, chữ thường, số và kí tự đặc biệt!"
      );
    } else {
      handleLogin();
    }
  };

  // Handle login
  const handleLogin = async () => {
    const data = {
      userName: username,
      password: password,
    };
    try {
      const response = await login(data);
      if (response) {
        const pond = await getALlPond();
        if (pond) {
          showMessage({
            message: "Thông báo",
            description: "Đăng nhập thành công!",
            type: "success",
            icon: "success",
          });
          navigation.navigate("Main");
        } else {
          navigation.navigate("AddPond");
          showMessage({
            message: "Thông báo",
            description: "Đăng nhập thành công!",
            type: "success",
            icon: "success",
          });
        }
      } else {
        showError(
          "Thông báo",
          response?.message || "Tên đăng nhập hoặc mặt khẩu bị sai!"
        );
      }
    } catch (error) {
      showError("Lỗi", error?.message || "Đã xảy ra lỗi không mong muốn!");
    }
  };

  const handleshowPassword = () => {
    setShowPassword(!showPassword);
  };

  // Google login
  const handleLoginByGoogle = async () => {
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=code&scope=profile%20email`;

    try {
      const result = await AuthSession.startAsync({ authUrl });
      if (result.type === "success") {
        console.log("Login thành công!", result);
      } else {
        console.log("Đăng nhập bị hủy!");
      }
    } catch (error) {
      console.error("Lỗi đăng nhập Google:", error);
    }
  };
  // ghi nho password

  const rememberPassword = async () => {
    if (rememberMe) {
      await AsyncStorage.setItem("password", password);
    } else {
      // remove password from local storage
      AsyncStorage.removeItem("password");
    }
  };
  useEffect(() => {
    rememberPassword();
  }, []);
  //
  useEffect(() => {
    const getPassWord = async () => {
      const storedPassword = await AsyncStorage.getItem("password");
      console.log("Stored Password:", storedPassword);
      if (storedPassword) {
        setPassword(storedPassword);
        setRememberMe(true);
      } else {
        setRememberMe(false);
      }
    };
    getPassWord();
  }, []);
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image source={require("../img/logo.jpg")} style={styles.logo} />
      </View>
      <Text style={styles.title}>Tôm khỏe, nhà nông thịnh vượng!</Text>
      <Text style={styles.subtitle}>ĐĂNG NHẬP</Text>
      <View style={styles.form}>
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Tên đăng nhập"
          style={styles.input}
        />
        <View>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Mật khẩu"
            secureTextEntry={showPassword}
            style={styles.input}
          />
          <TouchableOpacity
            style={{ position: "absolute", left: 245, top: 12 }}
            onPress={handleshowPassword}
          >
            <Icon
              style={{ zIndex: 100 }}
              name={!showPassword ? "visibility" : "visibility-off"}
              size={20}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.button} onPress={handleEnterForm}>
          <Text style={styles.buttonText}>ĐĂNG NHẬP</Text>
        </TouchableOpacity>
        <View style={[styles.rememberContainer, main.displayFlex]}>
          <View style={[main.displayFlex]}>
            <CheckBox
              value={rememberMe}
              onValueChange={setRememberMe}
              boxType="square" // Hình dạng của hộp (chỉ trên iOS)
              style={styles.checkbox}
              tintColors={{ true: "#2DA0FA", false: "#ccc" }} // Màu sắc khi chọn và không chọn
            />
            <Text style={styles.checkboxLabel}>Ghi nhớ mật khẩu</Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("ForgotPassword");
            }}
          >
            <Text style={styles.forgotPassword}>Quên mật khẩu ?</Text>
          </TouchableOpacity>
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
          onPress={handleLoginByGoogle}
        >
          <Image
            source={require("../img/google.png")}
            style={styles.googleLogo}
          />
          <Text style={styles.googleButtonText}>Đăng nhập bằng Google</Text>
        </TouchableOpacity> */}
        <View style={[main.displayFlex, main.justifyContentCenter]}>
          <Text style={styles.signupText}>Bạn chưa có tài khoản ? </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Đăng ký");
            }}
            style={styles.signupLink}
          >
            <Text>Đăng ký</Text>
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
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#CBD5E0",
    borderRadius: 5,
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
    fontWeight: "bold",
    margin: 10,
    color: "#2B6CB0", // blue
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "black", // Google blue
    padding: 12,
    borderRadius: 5,
    marginBottom: 16,
    justifyContent: "center",
  },
  googleLogo: {
    width: 25,
    height: 25,
    marginRight: 10,
  },
  googleButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    textAlign: "center",
  },
  googleButtonPressed: {
    opacity: 0.7,
  },
  signupText: {
    fontSize: 14,
  },
  signupLink: {
    fontSize: 14,
    color: "#2B6CB0", // blue
  },
});
