import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { showMessage } from "react-native-flash-message";
import RNPickerSelect from "react-native-picker-select";
import Icon from "react-native-vector-icons/MaterialIcons"; // Import the icon library
import { addNewPond } from "../../BaseURL/pond";
const AddInForPond = ({ navigation }) => {
  const [namePond, setNamePond] = useState("");
  const [loaiTom, setLoaiTom] = useState("");
  const [status, setStatus] = useState("Đang hoạt động");
  const [viTriDiaLy, setViTriDiaLy] = useState("");

  const showError = (message, description) => {
    showMessage({
      message,
      description,
      type: "danger",
      icon: "danger",
    });
  };

  const handleAddNew = async () => {
    const data = {
      farmName: namePond,
      shrimpType: loaiTom,
      pondStatus: status,
      location: viTriDiaLy,
    };
    try {
      const responsive = await addNewPond(data);
      if (responsive) {
        showMessage({
          message: "Thông báo",
          description: "Thêm trại thành công!",
          type: "success",
          icon: "success",
        });
        navigation.navigate("Main");
      } else {
        console.log("Thêm trại thất bại!");
      }
    } catch (error) {
      console.error("Thêm trại thất bại:", error);
      // Thông báo l��i nếu đăng ký thất bại
      alert("Thêm trại thất bại!");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Icon name="arrow-back" size={25} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tạo trại</Text>
        <TouchableOpacity onPress={handleAddNew} style={styles.saveButton}>
          <Text style={styles.saveText}>Lưu</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>Thông tin:</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>1. Tên Trại:</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập tên trại..."
            value={namePond}
            onChangeText={setNamePond}
          />
        </View>
        {/* <View style={styles.inputGroup}>
          <Text style={styles.label}>2. Số lượng ao nuôi:</Text>
          <View style={styles.pickerContainer}>
            <RNPickerSelect
              selectedValue={numberPond}
              onValueChange={(itemValue) => setNumberPond(itemValue)}
              items={[
                { label: "04", value: "04" },
                { label: "05", value: "05" },
                { label: "06", value: "06" },
                { label: "07", value: "07" },
              ]}
            />
          </View>
        </View> */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>3. Loại tôm nuôi:</Text>
          <TextInput
            style={styles.input}
            placeholder="Tôm sú"
            value={loaiTom}
            onChangeText={setLoaiTom}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>4. Trạng thái ao nuôi:</Text>
          <View style={styles.pickerContainer}>
            <RNPickerSelect
              selectedValue={status}
              onValueChange={(itemValue) => setStatus(itemValue)}
              items={[
                { label: "Đang hoạt động", value: "Đang hoạt động" },
                { label: "Mới hoạt động", value: "Mới hoạt động" },
                { label: "Chưa hoạt động", value: "Chưa hoạt động" },
              ]}
            />
          </View>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>5. Vị trí địa lý:</Text>
          <TextInput
            style={styles.input}
            placeholder="Ví dụ 1000m2..."
            value={viTriDiaLy}
            onChangeText={setViTriDiaLy}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
  },
  header: {
    width: "100%",
    backgroundColor: "#1E90FF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    flex: 1,
  },
  backIcon: {
    color: "#ffffff",
    fontSize: 18,
  },
  headerTitle: {
    flex: 4,
    textAlign: "center",
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  saveButton: {
    flex: 1,
  },
  saveText: {
    color: "#ffffff",
    fontWeight: "bold",
    textAlign: "right",
  },
  formContainer: {
    width: "90%",
    marginTop: 20,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E90FF",
    textAlign: "center",
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: "#333333",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    overflow: "hidden",
  },
});

export default AddInForPond;
