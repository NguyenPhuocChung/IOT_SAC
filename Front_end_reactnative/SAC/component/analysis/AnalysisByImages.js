import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import main from "../../stylesheet/main";

export default function AnalysisByImg() {
  const [imageUri, setImageUri] = useState(null);
  const [disease, setDisease] = useState(null);
  const [loading, setLoading] = useState(false);
  // Yêu cầu quyền truy cập camera hoặc thư viện
  const requestPermissions = async () => {
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
    const mediaLibraryPermission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!cameraPermission.granted || !mediaLibraryPermission.granted) {
      Alert.alert("Cảnh báo", "Bạn cần cấp quyền để sử dụng ứng dụng!");
      return false;
    }
    return true;
  };

  // Hàm chụp ảnh
  const handleTakePhoto = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // Hàm chọn ảnh từ thư viện
  const handleChoosePhoto = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // Hàm gửi ảnh lên server bằng Axios
  const handleUploadPhoto = async () => {
    if (!imageUri) {
      Alert.alert("Thông báo", "Vui lòng chọn hoặc chụp ảnh trước!");
      return;
    }

    const formData = new FormData();
    formData.append("image", {
      uri: imageUri,
      name: "photo.jpg",
      type: "image/jpeg",
    });
    setLoading(true);
    try {
      const response = await axios.post(
        "http://192.168.1.4:3000/diagnose",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 200) {
        Alert.alert("Thành công", "Ảnh đã được tải lên thành công!");
        setDisease(response.data.most_likely_disease); // Set disease object directly
        setLoading(false); // Hide loading indicator
      } else {
        Alert.alert("Lỗi", "Không thể tải ảnh lên. Hãy thử lại!");
      }
    } catch (error) {
      console.error("Lỗi khi tải ảnh:", error);
      Alert.alert("Lỗi", "Không thể kết nối đến server!");
      console.log("Image URI:", imageUri);
    }
  };

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color="#00ff00" />}

      {disease ? (
        <Text style={styles.diseaseText}>
          Bệnh: <Text style={styles.diseaseName}>{disease.disease}</Text>
          {" - "}
          Phần trăm của{"  "}
          <Text style={styles.confidence}>
            {disease.disease} là {disease.confidence}%
          </Text>
        </Text>
      ) : (
        <Text style={[main.textCenter]}>Vui lòng chọn ảnh hoặc chụp ảnh!</Text>
      )}

      {imageUri && (
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          resizeMode="contain"
        />
      )}
      <View style={[main.displayFlex, main.justifyContentAround]}>
        <TouchableOpacity
          style={[styles.button, main.displayFlex, main.gap]}
          onPress={handleTakePhoto}
        >
          <Icon name="photo-camera" size={25} color="white" />
          <Text style={styles.buttonText}>Chụp ảnh</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, main.displayFlex, main.gap]}
          onPress={handleChoosePhoto}
        >
          <Icon name="add-photo-alternate" size={25} color="white" />
          <Text style={styles.buttonText}>Chọn ảnh </Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={handleUploadPhoto}
        >
          <Text style={styles.buttonText}>Bắt đầu phân tích ảnh</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  diseaseText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginVertical: 10,
    lineHeight: 24,
  },
  diseaseName: {
    fontWeight: "bold",
    color: "#007BFF", // Blue for the disease name
  },
  confidence: {
    color: "#28A745", // Green for the confidence
  },
  container: {
    backgroundColor: "#f0f0f0",
    padding: 16,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
  },
  uploadButton: {
    backgroundColor: "#28A745",
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
    width: "80%",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 300,
    marginVertical: 20,
  },
});
