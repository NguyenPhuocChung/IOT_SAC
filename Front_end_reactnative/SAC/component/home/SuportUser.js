import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { sendFeedback } from "../../auth/feedbackUser";

const SupportUser = ({ navigation }) => {
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendFeedback = async () => {
    if (!feedback) {
      Alert.alert(
        "Thông báo",
        "Bạn chưa nhập nội dung phản hồi. Vui lòng thử lại !!"
      );
      return;
    }

    setLoading(true);

    try {
      await sendFeedback({ feedback });
      setLoading(false);
      Alert.alert(
        "Hoàn tất",
        "Cảm ơn bạn !! Phản hồi của bạn đã được gửi thành công."
      );
      navigation.goBack();
    } catch (error) {
      setLoading(false);
      console.error("Lỗi khi gửi phản hồi:", error);
      Alert.alert("Lỗi", "Không thể gửi phản hồi. Vui lòng thử lại!");
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2DA0FA" />
        <Text style={styles.loadingText}>Đang xử lý...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Những vấn đề cần cải thiện:</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Giúp chúng tôi cải thiện bằng cách chia sẻ góp ý của bạn ......."
        multiline={true}
        value={feedback}
        onChangeText={setFeedback}
      />
      <TouchableOpacity style={styles.sendButton} onPress={handleSendFeedback}>
        <Text style={styles.buttonText}>Gửi phản hồi</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.cancelText}>Hủy bỏ</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    backgroundColor: "#E0E0E0",
    padding: 12,
    borderRadius: 5,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#015C96",
    borderRadius: 10,
    height: 350,
    padding: 12,
    marginBottom: 20,
    textAlignVertical: "top",
    justifyContent: "center",
    alignItems: "center",
    color: "#333",
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: "#2DA0FA",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  cancelButton: {
    alignItems: "center",
  },
  cancelText: {
    color: "#015C92",
    fontSize: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#333",
  },
});

export default SupportUser;
