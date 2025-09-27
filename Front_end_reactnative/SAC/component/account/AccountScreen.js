import Feather from "@expo/vector-icons/Feather";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { getUserProfile } from "../../BaseURL/userApi.js";

const AccountScreen = ({ route, navigation }) => {
  const [profile, setProfile] = useState(null);
  const [newUserName, setNewUserName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhoneNumber, setNewPhoneNumber] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [isEmailChanged, setIsEmailChanged] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchProfile = async () => {
    try {
      const data = await getUserProfile();
      console.log("====================================");
      console.log(data);
      console.log("====================================");
      setProfile(data);
      setNewUserName(data.userName);
      setNewEmail(data.email);
      setNewPhoneNumber(data.phoneNumber);
      setNewAddress(data.address);
    } catch (error) {
      Alert.alert("Lỗi", error.message);
    }
  };

  useEffect(() => {
    // Kiểm tra nếu có thông tin mới từ EmailOTP
    if (route.params?.updatedProfile) {
      const { updatedProfile } = route.params;
      setProfile(updatedProfile);
      setNewUserName(updatedProfile.userName);
      setNewEmail(updatedProfile.email);
      setNewPhoneNumber(updatedProfile.phoneNumber);
      setNewAddress(updatedProfile.address);
    } else {
      fetchProfile();
    }
  }, [route.params?.updatedProfile]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchProfile();
    setRefreshing(false);
  };

  const handleUpdate = async () => {
    // Nội dung xử lý cập nhật...
  };

  const handleDeleteAccount = () => {
    // Nội dung xử lý xóa tài khoản...
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      <View style={styles.container}>
        <Text style={styles.titleHeader}>Thông tin tài khoản</Text>

        <Text style={styles.label}>Tên người dùng</Text>
        <View style={styles.inputContainer}>
          <Feather name="user" size={24} color="#015C92" style={styles.icon} />
          <TextInput
            value={newUserName}
            onChangeText={setNewUserName}
            style={styles.input}
            placeholder="Nhập tên người dùng"
          />
        </View>

        <Text style={styles.label}>Email</Text>
        <View style={styles.inputContainer}>
          <Feather name="mail" size={24} color="#015C92" style={styles.icon} />
          <TextInput
            value={newEmail}
            onChangeText={setNewEmail}
            style={styles.input}
            placeholder="Nhập email"
          />
        </View>

        <Text style={styles.label}>Số điện thoại</Text>
        <View style={styles.inputContainer}>
          <Feather name="phone" size={24} color="#015C92" style={styles.icon} />
          <TextInput
            value={newPhoneNumber}
            onChangeText={setNewPhoneNumber}
            style={styles.input}
            keyboardType="numeric"
            placeholder="Nhập số điện thoại"
          />
        </View>

        <Text style={styles.label}>Địa chỉ</Text>
        <View style={styles.inputContainer}>
          <Feather name="home" size={24} color="#015C92" style={styles.icon} />
          <TextInput
            value={newAddress}
            onChangeText={setNewAddress}
            style={styles.input}
            placeholder="Nhập địa chỉ"
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={handleUpdate}>
            <Text style={styles.buttonText}>Cập nhật</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("UpdatePassword")}
          >
            <Text style={styles.buttonText}>Đổi Mật Khẩu</Text>
          </TouchableOpacity>
        </View>

        {isLoading && (
          <ActivityIndicator
            size="large"
            color="#2DA0FA"
            style={styles.loader}
          />
        )}

        <TouchableOpacity
          style={styles.feedbackContainer}
          onPress={() => navigation.navigate("SupportUser")}
        >
          <Text style={styles.feedback}>Đánh giá và phản hồi</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteContainer}
          onPress={() => handleDeleteAccount()}
        >
          <Text style={styles.delete}>Xóa tài khoản vĩnh viễn</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 70,
    backgroundColor: "white",
  },
  titleHeader: {
    color: "#01476E",
    fontSize: 38,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 56,
    width: "100%",
  },
  label: {
    fontSize: 20,
    fontWeight: "500",
    color: "#01476E",
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#015C92",
    borderWidth: 1.8,
    borderRadius: 8,
    height: 50,
    marginBottom: 15,
    width: "100%",
  },
  icon: {
    paddingLeft: 10,
  },
  input: {
    flex: 1,
    paddingHorizontal: 18,
    fontSize: 18,
    color: "#01476E",
  },
  button: {
    backgroundColor: "#2DA0FA",
    paddingVertical: 12,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    width: "49%",
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
  loader: {
    marginTop: 20,
    justifyContent: "center",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    zIndex: 999,
  },
  feedbackContainer: {
    textAlign: "center",
    width: "100%",
  },
  feedback: {
    textAlign: "center",
    fontSize: 20,
    color: "#01476E",
    marginTop: 36,
    width: "100%",
    fontWeight: "500",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 20,
  },
  deleteContainer: {
    textAlign: "center",
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    bottom: 20,
  },
  delete: {
    textAlign: "center",
    fontSize: 15,
    color: "red",
    marginTop: 34,
    width: "100%",
    fontWeight: "500",
    fontStyle: "italic",
    textDecorationLine: "underline",
  },
});

export default AccountScreen;
