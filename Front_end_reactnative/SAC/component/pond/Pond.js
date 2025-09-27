import DateTimePicker from "@react-native-community/datetimepicker";
import Voice from "@react-native-voice/voice";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { Client, Message } from "paho-mqtt";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import RNPickerSelect from "react-native-picker-select";
import QRCode from "react-native-qrcode-svg";
import Icon from "react-native-vector-icons/MaterialIcons"; // Import thư viện icon
import main from "../../stylesheet/main";
export default function ManagePond() {
  const [selectedStage, setSelectedStage] = useState("");
  const [selectedDay, setSelectedDay] = useState(new Date());
  const [note, setNote] = useState("");
  const [savedNotes, setSavedNotes] = useState([]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const qrCodeRef = useRef();
  const [ph, setPh] = useState("10");
  const [temperature, setTemperature] = useState("10");

  const pondStatus = [
    { title: "Độ pH", value: ph },
    { title: "Oxy", value: "5 mg/L" },
    { title: "Nhiệt độ", value: temperature },
    { title: "Sộ mận", value: "45‰" },
  ];

  useEffect(() => {
    // Tạo client MQTT
    const client = new Client(
      "b63947bc0aa64dfa86fe270d14cad12f.s1.eu.hivemq.cloud", // Broker URL
      Number(8884), // WebSocket Port
      "/mqtt", // Path
      `clientId-${Math.random().toString(16).substr(2, 8)}` // Unique client ID
    );

    // Kết nối MQTT
    client.connect({
      useSSL: true, // Sử dụng SSL
      userName: "chung", // Tên đăng nhập HiveMQ
      password: "Chungnp160902@", // Mật khẩu HiveMQ
      onSuccess: () => {
        console.log("Connected to MQTT broker");

        // Đăng ký topic
        client.subscribe("sensor/data");

        // Gửi tin nhắn (tùy chọn)
        const message = new Message("React Native is connected!");
        message.destinationName = "sensor/data";
        client.send(message);
      },
      onFailure: (err) => {
        console.error("MQTT connection failed:", err);
      },
    });

    // Lắng nghe tin nhắn
    client.onMessageArrived = (message) => {
      console.log(
        `Message received on topic ${message.destinationName}: ${message.payloadString}`
      );

      try {
        // Xử lý chuỗi dạng "pH: 5.05, Nhiệt độ: 25.69"
        const payload = message.payloadString;
        if (payload.includes("pH") && payload.includes("Nhiệt độ")) {
          const phMatch = payload.match(/pH:\s*([\d.]+)/);
          const tempMatch = payload.match(/Nhiệt độ:\s*([\d.]+)/);

          if (phMatch) {
            const newPhValue = parseFloat(phMatch[1]);
            setPh((prevPhArray) => [...prevPhArray, newPhValue]); // Add new pH value to array
          }
          if (tempMatch) {
            const newTValue = parseFloat(tempMatch[1]);
            setTemperature((prevTArray) => [...prevTArray, newTValue]);
          }
        } else {
          console.log("Unexpected message format:", payload);
        }
      } catch (error) {
        console.error("Failed to parse MQTT message:", error);
      }
    };

    // Đặt khoảng thời gian để cập nhật dữ liệu
    const interval = setInterval(() => {
      console.log("Refreshing data from MQTT...");
      if (client.isConnected()) {
        client.subscribe("sensor/data"); // Đăng ký lại để nhận dữ liệu mới
      }
    }, 5000000); // Cập nhật mỗi 5 giây

    // Dọn dẹp khi component bị hủy
    return () => {
      clearInterval(interval);
      client.disconnect();
    };
  }, []);
  const startRecording = async () => {
    try {
      setIsListening(true);
      await Voice.start("vi-VN");
    } catch (error) {
      console.error("Lỗi khi bắt đầu ghi âm:", error);
      Alert.alert("Error", "Unable to start voice recording.");
    }
  };

  const stopRecording = async () => {
    try {
      await Voice.stop();
      setIsListening(false);
    } catch (error) {
      console.error("Lỗi khi dừng ghi âm:", error);
      Alert.alert("Error", "Unable to stop voice recording.");
    }
  };

  const onSpeechResults = (event) => {
    if (event.value) {
      setNote(event.value[0]);
    }
  };

  React.useEffect(() => {
    Voice.onSpeechResults = onSpeechResults;
    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const handleSubmit = () => {
    if (!note.trim() || !selectedStage || !selectedDay) {
      Alert.alert("Validation Error", "Please fill all fields before saving.");
      return;
    }

    setSavedNotes([
      ...savedNotes,
      { note, stage: selectedStage, day: selectedDay },
    ]);
    setNote("");
  };

  const formatDate = (date) => {
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const showDatepicker = () => setShowDatePicker(true);

  const onChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setSelectedDay(selectedDate);
    }
  };

  const handleExportQR = async () => {
    if (savedNotes.length === 0) {
      Alert.alert("Export Error", "No notes to export.");
      return;
    }

    qrCodeRef.current.toDataURL(async (data) => {
      const filePath = `${FileSystem.cacheDirectory}savedNotesQR.png`;
      try {
        await FileSystem.writeAsStringAsync(filePath, data, {
          encoding: FileSystem.EncodingType.Base64,
        });
        await Sharing.shareAsync(filePath);
      } catch (error) {
        console.error("Error exporting QR code:", error);
        Alert.alert("Export Error", "Failed to export QR code.");
      }
    });
  };

  return (
    <>
    
      <ScrollView style={styles.container}>
        <View style={styles.infoBox}>
          <Text style={styles.title}>Ao 01 - Sú</Text>
          <Text>Loại tôm nuôi: Tôm Sú</Text>
          <Text>Diện tích ao: 5000m²</Text>
          <Text>Vị trí: Ấp Vĩnh Linh - huyện HV - tỉnh CM</Text>
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.sectionTitle}>Trạng thái ao</Text>
          {pondStatus.map((status, index) => (
            <View key={index} style={styles.statusItem}>
              <Text style={styles.statusTitle}>{status.title}:</Text>
              <Text style={styles.statusValue}>{status.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.logBox}>
          <Text style={styles.sectionTitle}>Nhật ký Ao Nuôi</Text>
          <RNPickerSelect
            onValueChange={(value) => setSelectedStage(value)}
            items={[
              { label: "Giai đoạn 1", value: "Giai đoạn 1" },
              { label: "Giai đoạn 2", value: "Giai đoạn 2" },
              { label: "Giai đoạn 3", value: "Giai đoạn 3" },
            ]}
            placeholder={{ label: "Chọn giai đoạn", value: null }}
            style={pickerSelectStyles}
          />
          <View style={[main.lineCenter]}></View>
          <View style={styles.datePickerContainer}>
            <TouchableOpacity
              style={[
                main.displayFlex,
                main.gap,
                { padding: 10, backgroundColor: "green", borderRadius: 10 },
              ]}
              onPress={showDatepicker}
            >
              <Icon name="calendar-month" size={20} color="white" />
              <Text style={{ color: "white" }}>Chọn ngày</Text>
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={selectedDay}
                mode="date"
                display="default"
                onChange={onChange}
              />
            )}
            <Text style={[main.textCenter]}>
              {selectedDay.getFullYear()} / {selectedDay.getMonth() + 1}/
              {selectedDay.getDate()}
            </Text>
          </View>

          <View style={[main.displayFlex]}>
            {/* Ghi chú */}
            <TextInput
              style={styles.input}
              placeholder="Thêm ghi chú..."
              value={note}
              onChangeText={setNote}
            />
            <TouchableOpacity
              style={isListening ? styles.stopButton : styles.recordButton}
              onPress={isListening ? stopRecording : startRecording}
            >
              <Icon name="mic" size={20} />
            </TouchableOpacity>
          </View>
          <Text style={styles.buttonText}>
            {isListening ? "Dừng Ghi Âm" : ""}
          </Text>
          {/* Nút ghi âm */}
          {/* Nút submit */}
          <Button title="Lưu ghi chú" onPress={handleSubmit} />
          {savedNotes.length > 0 && (
            <View style={styles.savedNotesBox}>
              <Text style={styles.sectionTitle}>Ghi chú đã lưu:</Text>
              {savedNotes.map((item, index) => (
                <View key={index} style={styles.savedNoteBox}>
                  <Text style={styles.savedNote}>
                    <Text style={styles.savedStage}>
                      Giai đoạn: {item.stage} - Ngày: {formatDate(item.day)}
                      {"\n"}
                    </Text>
                    {item.note}
                  </Text>
                </View>
              ))}
            </View>
          )}
          <View style={styles.qrContainer}>
            <QRCode
              value={JSON.stringify(savedNotes)}
              size={200}
              getRef={qrCodeRef}
            />
            <TouchableOpacity
              style={styles.exportButton}
              onPress={handleExportQR}
            >
              <Text style={styles.exportButtonText}>Export QR Code</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: 20,
  },
  infoBox: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#212529",
    marginBottom: 8,
  },
  statusBox: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#495057",
    marginBottom: 12,
  },
  statusItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#343a40",
  },
  statusValue: {
    fontSize: 16,
    color: "#6c757d",
  },
  logBox: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  input: {
    flex: 1,
    height: 45,
    borderColor: "#ced4da",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "#ffffff",
    fontSize: 16,
  },
  selectedInfo: {
    marginTop: 15,
    backgroundColor: "#e9ecef",
    padding: 12,
    borderRadius: 8,
  },
  selectedText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#495057",
  },
  savedNotesBox: {
    marginTop: 20,
  },
  savedNoteBox: {
    marginBottom: 15,
    backgroundColor: "#d1ecf1",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#bee5eb",
  },
  savedNote: {
    fontSize: 16,
    color: "#0c5460",
  },
  savedStage: {
    fontWeight: "600",
    color: "#0c5460",
  },
  datePickerContainer: {
    marginTop: 10,
    marginBottom: 20,
    alignItems: "center",
  },
  buttonText: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
    marginTop: 8,
    color: "#007bff",
  },
  recordButton: {
    backgroundColor: "#e9ecef",
    borderRadius: 50,
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  stopButton: {
    backgroundColor: "#ffc107",
    borderRadius: 50,
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  qrContainer: {
    marginTop: 20,
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
    alignItems: "center",
  },
  qrCodeBox: {
    alignItems: "center",
    marginVertical: 20,
  },
  exportButton: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  exportButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ced4da",
    borderRadius: 8,
    color: "#495057",
    backgroundColor: "#ffffff",
  },
  inputAndroid: {
    fontSize: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ced4da",
    borderRadius: 8,
    color: "#495057",
    backgroundColor: "#ffffff",
  },
});
