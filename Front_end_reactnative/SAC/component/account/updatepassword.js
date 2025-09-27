import Feather from "@expo/vector-icons/Feather"; // Import Feather icon
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { updatePassword1 } from "../../BaseURL/userApi"; // Import hàm updatePassword

const UpdatePasswordScreen = ({ navigation }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [visiblePasswordField, setVisiblePasswordField] = useState(null);
  const handleUpdatePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("Chú ý nhé!", "Vui lòng nhập đầy đủ tất cả các trường.");
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert("Oops!", "Mật khẩu mới và xác nhận không trùng khớp.");
      return;
    }
    Alert.alert("Xác nhận", "Bạn có chắc muốn cập nhật mật khẩu không?", [
      {
        text: "Cancel",
        onPress: () => {},
        style: "cancel",
      },
      {
        text: "OK",
        onPress: async () => {
          if (currentPassword === newPassword) {
            Alert.alert(
              "Có chút vấn đề",
              "Mật khẩu cũ không thể trùng với mật khẩu mới."
            );
            return;
          }

          const userData = { currentPassword, newPassword, confirmPassword };

          try {
            const response = await updatePassword1(userData);
            Alert.alert(
              "Thành công",
              response?.message || "Mật khẩu đã được cập nhật"
            );
          } catch (error) {
            Alert.alert("Lỗi", "Mật khẩu hiện tại không đúng");
          }
        },
      },
    ]);
  };

  const togglePasswordVisibility = (field) => {
    setVisiblePasswordField((prev) => (prev === field ? null : field));
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CẬP NHẬT MẬT KHẨU</Text>
      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Feather name="key" size={24} color="#015C92" style={styles.icon} />
          <TextInput
            style={styles.inputPassword}
            placeholder="Mật khẩu hiện tại"
            secureTextEntry={visiblePasswordField !== "current"} // Ẩn mật khẩu nếu không phải 'current'
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />
          <TouchableOpacity
            onPress={() => togglePasswordVisibility("current")}
            style={styles.eyeIcon}
          >
            <Feather
              name={visiblePasswordField === "current" ? "eye" : "eye-off"}
              size={24}
              color="#015C92"
            />
          </TouchableOpacity>
        </View>

        {/* Input New Password with Icon */}
        <View style={styles.inputContainer}>
          <Feather name="key" size={24} color="#015C92" style={styles.icon} />
          <TextInput
            style={styles.inputPassword}
            placeholder="Mật khẩu mới"
            secureTextEntry={visiblePasswordField !== "new"} // Ẩn mật khẩu nếu không phải 'new'
            value={newPassword}
            onChangeText={setNewPassword}
          />
          <TouchableOpacity
            onPress={() => togglePasswordVisibility("new")}
            style={styles.eyeIcon}
          >
            <Feather
              name={visiblePasswordField === "new" ? "eye" : "eye-off"}
              size={24}
              color="#015C92"
            />
          </TouchableOpacity>
        </View>

        {/* Input Confirm New Password with Icon */}
        <View style={styles.inputContainer}>
          <Feather name="key" size={24} color="#015C92" style={styles.icon} />
          <TextInput
            style={styles.inputPassword}
            placeholder="Xác nhận mật khẩu mới"
            secureTextEntry={visiblePasswordField !== "confirm"}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity
            onPress={() => togglePasswordVisibility("confirm")}
            style={styles.eyeIcon}
          >
            <Feather
              name={visiblePasswordField === "confirm" ? "eye" : "eye-off"}
              size={24}
              color="#015C92"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleUpdatePassword}>
          <Text style={styles.buttonText}>CẬP NHẬT</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            navigation.navigate("ForgotPassword");
          }}
        >
          <Text style={styles.forgotPassword}>Quên mật khẩu ?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    color: "#015C92",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    borderColor: "#015C92",
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: "#fff",
    width: "100%",
    paddingLeft: 15,
    paddingRight: 40,
  },
  form: {
    width: "94%",
    padding: 30,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  icon: {
    marginRight: 10,
  },
  eyeIcon: {
    position: "absolute",
    right: 15,
    top: "50%",
    transform: [{ translateY: -12 }],
  },
  inputPassword: {
    flex: 1,
    height: 55,
    fontSize: 17,
  },
  button: {
    backgroundColor: "#2DA0FA",
    padding: 12,
    borderRadius: 5,
    marginBottom: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  forgotPassword: {
    textAlign: "center",
    color: "#2B6CB0", // blue
    fontSize: 16,
    marginTop: 10,
  },
});

export default UpdatePasswordScreen;
