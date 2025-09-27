import { Client, Message } from "paho-mqtt";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Circle, Svg } from "react-native-svg";
import Icon from "react-native-vector-icons/MaterialIcons"; // Import thư viện icon
import { getDisease } from "../../BaseURL/analysis";
import main from "../../stylesheet/main";

const screenWidth = Dimensions.get("window").width;

const Analysis = ({ navigation }) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const showDatepicker = () => setShowDatePicker(true);
  const [selectedDay, setSelectedDay] = useState(new Date());
  const [modalVisible, setModalVisible] = useState(false);
  const [data, setData] = useState("");
  const [temperature, setTemperature] = useState("29.1");
  const [loading, setLoading] = useState(false);
  const [ph, setPh] = useState("7.5");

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
  /////////
  const CircularProgress = ({ percentage }) => {
    const radius = 35; // Bán kính hình tròn
    const strokeWidth = 5; // Độ dày viền
    const size = radius * 2 + strokeWidth; // Kích thước tổng thể
    const circumference = 2 * Math.PI * radius; // Chu vi hình tròn
    const strokeDashoffset = circumference - (percentage / 100) * circumference; // Tính phần trăm

    return (
      <View style={styles.desease}>
        <Svg height={size} width={size}>
          {/* Hình tròn nền (vàng) */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#3354F4" // Màu vàng
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Hình tròn phần trăm (đỏ) */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#DE2B10" // Màu đỏ
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            rotation="-90" // Bắt đầu từ đỉnh
            origin={`${size / 2}, ${size / 2}`} // Tâm của hình tròn
          />
        </Svg>
        {/* Phần trăm hiển thị */}
        <Text style={styles.percentageText}>{percentage}%</Text>
      </View>
    );
  };
  //
  const onChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setSelectedDay(selectedDate);
    }
  };
  // //////
  const handleGetDisease = async () => {
    setLoading(true);
    const diseaseData = {
      temperature: temperature,
      ph: ph,
      dissolved_oxygen: 5.5,
      salinity: 30,
      ammonia: 0.02,
      nitrite: 0.01,
    };
    try {
      const data = await getDisease(diseaseData);
      console.log("====================================");
      console.log(data);
      console.log("====================================");
      setData(data);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching disease: ", error);
    }
  };
  useEffect(() => {
    handleGetDisease();
  }, [temperature]);
  // /////
  return (
    <View style={styles.container}>
      {/* <TouchableOpacity
        style={[main.arrowBack, main.displayFlex, main.gap, main.buttonBack]}
        onPress={() => {
          // Navigate back to the previous screen
          navigation.goBack();
        }}
      >
        <Icon name="arrow-back" size={15} color="white" />
        <Text style={[main.titleBack]}>Back</Text>
      </TouchableOpacity> */}
      <ScrollView>
        {/* Header */}
        <View
          style={[
            main.displayFlex,
            main.justifyContentBetween,
            main.marginHorizontal,
          ]}
        >
          {/* <View style={styles.datePickerContainer}>
            <Button
              title="Chọn ngày"
              color="#2DA0FA"
              onPress={showDatepicker}
            />
            {showDatePicker && (
              <DateTimePicker
                value={selectedDay}
                mode="date"
                display="default"
                onChange={onChange}
              />
            )}
          </View> */}
          <Text style={[main.textCenter, main.textTitle]}>Biểu đồ</Text>
        </View>
        {/* Biểu đồ */}
        {/* <LineChart
          data={{
            labels: [
              "01",
              "02",
              "03",
              "04",
              "05",
              "06",
              "07",
              "08",
              "09",
              "10",
            ],
            datasets: [
              { data: temperature, color: () => "#FF6384" },
              {
                data: [27, 29, 30, 28, 26, 27, 30, 29, 28, 27],
                color: () => "#FFCE56",
              },
              {
                data: [15, 18, 12, 15, 10, 15, 18, 13, 10, 15],
                color: () => "#36A2EB",
              },
              { data: ph, color: () => "#4BC0C0" },
            ],
          }}
          width={screenWidth}
          height={220}
          chartConfig={{
            backgroundColor: "#ffffff",
            backgroundGradientFrom: "#ffffff",
            backgroundGradientTo: "#ffffff",
            color: (opacity = 1) => `rgba(198, 226, 255, ${opacity})`,
            labelColor: () => "#333", // màu sô
            strokeWidth: 2,
            propsForDots: {
              r: "4",
              strokeWidth: "2",
              // stroke: "#ffa726", tô viền
            },
          }}
          bezier
          style={styles.chart}
        /> */}

        {/* Chú thích */}
        <View style={styles.legend}>
          <Text style={[styles.legendText, styles.colorPH]}>PH: {ph}</Text>
          <Text style={[styles.legendText, styles.colorTempare]}>
            T: {temperature}°C
          </Text>
          <Text style={[styles.legendText, styles.colorNatri]}>Mặn: 15</Text>
          <Text style={[styles.legendText, styles.colorOxy]}>Oxy: 5</Text>
        </View>

        {/* Dự đoán bệnh */}
        <View style={[main.displayFlex, main.justifyContentCenter, main.gap]}>
          <View style={[main.displayFlex, main.gap]}>
            <Text style={styles.pointPH}></Text>
            <Text>PH</Text>
          </View>
          <View style={[main.displayFlex, main.gap]}>
            <Text style={styles.pointTempare}></Text>
            <Text>Nhiệt độ</Text>
          </View>
          <View style={[main.displayFlex, main.gap]}>
            <Text style={styles.pointOxy}></Text>
            <Text>Oxy</Text>
          </View>
          <View style={[main.displayFlex, main.gap]}>
            <Text style={styles.pointNatri}></Text>
            <Text>Độ mặn</Text>
          </View>
        </View>
        <Text style={[main.textTitle, main.textCenter]}>Dự đoán bệnh</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#00ff00" />
        ) : (
          <View style={styles.predictionContainer}>
            {data ? (
              Object.keys(data).map((disease, index) => (
                <View style={styles.card} key={index}>
                  <Text
                    style={[
                      main.bold,
                      { fontWeight: "bold", fontSize: 15, marginBottom: 10 },
                    ]}
                  >
                    Bệnh
                  </Text>
                  <View style={[main.display, main.gap]}>
                    <View style={styles.appContainer}>
                      <CircularProgress percentage={data[disease]} />
                    </View>
                    <View>
                      <Text style={[{ width: "50%", fontSize: 14 }, main.bold]}>
                        {disease}
                      </Text>
                      <TouchableOpacity
                        style={[main.displayFlex]}
                        onPress={() => {
                          setModalVisible(true);
                        }}
                      >
                        <Text style={styles.cardSolution}>Giải pháp</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  {/* 
                  <View style={[main.display]}>
                   
                    <View style={[{ width: "50%" }]}>
                      <Text style={styles.cardTitle}>{disease}</Text>
                      
                    </View> */}
                  {/* </View> */}
                </View>
              ))
            ) : (
              <Text style={styles.textCenter}>No data available</Text>
            )}
          </View>
        )}
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setModalVisible(!modalVisible);
          }}
        >
          <View style={[styles.centeredView]}>
            <View style={[styles.modalView, main.gap]}>
              <Icon name="emoji-objects" size={30} />
              <Text style={styles.modalText}>
                This will create a container with a blue border, white
                background, and all content aligned to the right. Let me know if
                you'd like further refinements!
              </Text>
              <Pressable
                style={[styles.buttonClose]}
                onPress={() => setModalVisible(!modalVisible)}
              >
                <Text style={{ color: "white" }}>Đóng</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  appContainer: {},
  desease: {
    justifyContent: "center",
    alignItems: "center",
  },
  percentageText: {
    position: "absolute",
    fontSize: 15,
    fontWeight: "bold",
    color: "#333",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  buttonClose: {
    backgroundColor: "red",
    borderRadius: 5,
    padding: 10,
    elevation: 2,
  },

  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    backgroundColor: "#00A5FF",
    paddingVertical: 20,
    alignItems: "center",
  },
  headerText: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  chart: {
    marginVertical: 10,
    alignSelf: "center",
  },
  legend: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  legendText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "bold",
  },
  colorPH: {
    color: "#4BC0C0",
  },
  colorTempare: {
    color: "#FF6384",
  },
  colorOxy: {
    color: "#FFCE56",
  },
  colorNatri: {
    color: "#36A2EB",
  },
  pointPH: {
    width: 10,
    height: 10,
    borderRadius: 50,
    backgroundColor: "#4BC0C0",
  },
  pointTempare: {
    width: 10,
    height: 10,
    borderRadius: 50,
    backgroundColor: "#FF6384",
  },
  pointOxy: {
    width: 10,
    height: 10,
    borderRadius: 50,
    backgroundColor: "#FFCE56",
  },
  pointNatri: {
    width: 10,
    height: 10,
    borderRadius: 50,
    backgroundColor: "#36A2EB",
  },

  predictionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    marginTop: 20,
  },
  card: {
    width: "45%",
    elevation: 3,
    backgroundColor: "#F6F6F6",
    marginVertical: 10,
    padding: 10,
    borderRadius: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  cardPercentage: {
    width: "70%",
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF6384",
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#FF6384",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 50,
    textAlign: "center",
    backgroundColor: "white",
  },
  cardSolution: {
    fontSize: 14,
    color: "#00A5FF",
    textDecorationLine: "underline",
  },
  datePickerContainer: {
    backgroundColor: "#2DA0FA", // White background
    borderRadius: 5, // Optional: rounded corners
    padding: 3,
    margin: 10, // Optional: spacing around the container
  },
});

export default Analysis;
