import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { fetchPonds } from "../../BaseURL/pond";
import main from "../../stylesheet/main";

const Home = ({ navigation }) => {
  // const apiKey = "0ec879ec9900ca5b90033d3102ad7771"; // Thay 'YOUR_API_KEY' bằng API Key của bạn
  // const baseUrl = "http://api.weatherstack.com/current"; // Địa chỉ API của Weatherstack
  const [hum, setHum] = useState("");
  const [wind, setWind] = useState("");
  const [location, setLocation] = useState("");
  const [temperature, setTemperature] = useState(null);
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState("");
  // Hàm lấy thông tin thời tiết
  // async function getWeather(location) {
  //   try {
  //     const response = await axios.get(baseUrl, {
  //       params: {
  //         access_key: apiKey,
  //         query: location, // Tên thành phố hoặc tọa độ
  //       },
  //     });

  //     const data = response.data;

  //     // Kiểm tra xem API có trả về dữ liệu hợp lệ không
  //     if (data.success === false) {
  //       console.log("Error:", data.error.info);
  //       return;
  //     }

  //     // Trích xuất dữ liệu cần thiết từ phản hồi
  //     const locationName = data.location.name;
  //     const date = new Date(data.location.localtime).toLocaleString(); // Chuyển đổi thời gian từ API thành định dạng dễ đọc
  //     const wind = data.current.wind_speed; // Tốc độ gió
  //     const hum = data.current.humidity; // Độ ẩm
  //     const temperature = data.current.temperature; // Nhiệt độ
  //     const weather = data.current.weather_descriptions[0];
  //     setWeather(weather);
  //     setLocation(locationName);
  //     setHum(hum);
  //     setDate(date);
  //     setWind(wind);
  //     setTemperature(temperature);
  //   } catch (error) {
  //     console.error("Error fetching weather data:", error);
  //   }
  // }

  // Gọi hàm với tên thành phố bạn muốn lấy thông tin
  // getWeather("can tho"); // Thay 'Hanoi' bằng tên thành phố hoặc tọa độ bạn muốn kiểm tra
  const handleReject = () => {
    Alert.alert("Tính năng đang được phát triển!");
  };
  const Menu = () => {
    const [ponds, setPonds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPond, setSelectedPond] = useState(null); // Pond được chọn
    const [modalVisible, setModalVisible] = useState(false); // Trạng thái của Modal

    useEffect(() => {
      const loadPonds = async () => {
        try {
          const data = await fetchPonds();
          setPonds(data);
        } catch (error) {
          console.error("Lỗi khi load data:", error);
        } finally {
          setLoading(false);
        }
      };

      loadPonds();
    }, []);

    // Hàm hiển thị chi tiết ao nuôi
    const handlePondPress = (pond) => {
      setSelectedPond(pond); // Lưu ao được chọn
      setModalVisible(true); // Hiển thị modal
    };

    // Render từng ao nuôi
    const renderPond = ({ item }) => (
      <TouchableOpacity
        onPress={() => handlePondPress(item)}
        style={styles.pondItem}
      >
        <FontAwesome6 name="shrimp" size={38} color="black" />
        <Text style={styles.pondText}>
          {item?.farmName || "Tên ao chưa có"}
        </Text>
      </TouchableOpacity>
    );

    // Khung cuối để thêm ao nuôi
    const renderFooter = () => (
      <View>
        {/* Khung Thêm Ao nuôi */}
        <TouchableOpacity
          style={[styles.pondItem]}
          onPress={() => navigation.navigate("AddPond")}
        >
          <Entypo name="plus" size={34} color="black" />
          <Text style={styles.pondText}>Thêm Ao nuôi ....</Text>
        </TouchableOpacity>

        {/* Nút Đăng Xuất */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => console.log("Đăng xuất")} // Thay đăng xuất
        >
          <Text style={styles.logoutText}>ĐĂNG XUẤT</Text>
        </TouchableOpacity>
      </View>
    );

    return (
      <View style={styles.container}>
        <Text style={styles.title}>Các ao đã có</Text>
        {loading ? (
          <Text>Đang tải dữ liệu...</Text>
        ) : (
          <FlatList
            data={ponds}
            keyExtractor={(item) => item._id}
            renderItem={renderPond}
            ListFooterComponent={renderFooter}
            nestedScrollEnabled={true}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}

        {/* Modal hiển thị chi tiết ao */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)} // Đóng modal khi nhấn ngoài
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Chi tiết ao nuôi</Text>
              {selectedPond && (
                <>
                  <Text style={styles.modalText}>
                    <Text style={styles.label}>Tên Trại :</Text>
                    {selectedPond.farmName}
                  </Text>
                  <Text style={styles.modalText}>
                    <Text style={styles.label}>Số lượng ao nuôi :</Text>
                    {selectedPond.pondQuantity}
                  </Text>
                  <Text style={styles.modalText}>
                    <Text style={styles.label}>Loại tôm nuôi :</Text>
                    {selectedPond.shrimpType}
                  </Text>
                  <Text style={styles.modalText}>
                    <Text style={styles.label}>Trạng thái ao nuôi :</Text>
                    {selectedPond.pondStatus}
                  </Text>
                  <Text style={styles.modalText}>
                    <Text style={styles.label}>Vị trí địa lý :</Text>
                    {selectedPond.location}
                  </Text>
                </>
              )}
              <Pressable
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Đóng</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Image
          source={require("../../img/logo.jpg")}
          style={{ width: 40, height: 40 }}
        />
        <TouchableOpacity onPress={Menu}>
          <Icon name="menu" size={45} />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.main}>
        {/* Weather Section */}

        <LinearGradient
          // Thiết lập gradient với góc và các màu tương ứng
          colors={["#47BFDF", "#4A91FF"]}
          start={{ x: 0.2, y: 0 }} // Điểm bắt đầu của gradient
          end={{ x: 1, y: 1 }} // Điểm kết thúc của gradient
          style={styles.weatherCard}
        >
          <View style={styles.weatherInfo}>
            <Text style={styles.city}>{location}</Text>
            <Text style={styles.temperature}>{temperature}°C</Text>
          </View>
          <View style={styles.weatherDetails}>
            <Text style={styles.weatherText}> {date}</Text>
            <Text style={[styles.weatherText, main.bold]}>{weather}</Text>
            <View style={[main.displayFlex, main.justifyContentBetween]}>
              <View style={[main.displayFlex, main.gap]}>
                <Icon
                  style={[main.witdhIcon]}
                  name="wind-power"
                  size={15}
                  color="white"
                />
                <Text style={styles.weatherText}>Gió:</Text>
              </View>
              <Icon />
              <Text style={styles.weatherText}>{wind}km/h</Text>
            </View>
            <View style={[main.displayFlex, main.justifyContentBetween]}>
              <View style={[main.displayFlex, main.gap]}>
                <Icon
                  style={[main.witdhIcon]}
                  name="cloud"
                  color="white"
                  size={15}
                />
                <Text style={styles.weatherText}>Mưa:</Text>
              </View>
              <Text style={styles.weatherText}>{hum}%</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Management Section */}
        <View style={[main.displayFlex]}>
          <View style={[main.line]}></View>
          <Text style={styles.managementTitle}>Quản Lý</Text>
          <View style={[main.line]}></View>
        </View>
        <View style={styles.grid}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Quản lý ao");
            }}
            style={styles.card}
          >
            <Icon name="book" size={40} color="#3b82f6" />
            <Text style={[styles.cardText, { color: "#3b82f6" }]}>
              Quản lý ao
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Analysis");
            }}
            style={styles.card}
          >
            <Icon name="bar-chart" size={40} color="#22c55e" />
            <Text style={[styles.cardText, { color: "#22c55e" }]}>
              Biểu đồ phân tích
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.card}
            onPress={() => {
              navigation.navigate("Chi tiêu");
            }}
          >
            <Icon name="savings" size={40} color="#ef4444" />
            <Text style={[styles.cardText, { color: "#ef4444" }]}>
              Quản lý chi tiêu
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.card}
            onPress={() => {
              handleReject();
              // navigation.navigate("Tài Liệu");
            }}
          >
            <Icon name="description" size={40} color="#f59e0b" />
            <Text style={[styles.cardText, { color: "#f59e0b" }]}>
              Tài liệu
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.card}
          onPress={() => {
            navigation.navigate("Phân tích ảnh");
          }}
        >
          <Icon name="camera" size={40} color="#333333" />
          <Text style={[styles.cardText, { color: "#333333" }]}>
            Phân tích bệnh qua ảnh
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  header: {
    backgroundColor: "#3b82f6",
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
  },
  logo: {
    height: 40,
    width: 40,
    borderRadius: 20,
  },
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  userName: {
    color: "#fff",
    marginLeft: 8,
  },
  main: {
    alignItems: "center",
    padding: 16,
  },
  weatherCard: {
    borderRadius: 12,
    padding: 16,
    width: "100%",
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  weatherInfo: {
    justifyContent: "center",
  },
  city: {
    color: "#fff",
    fontSize: 18,
  },
  temperature: {
    color: "#fff",
    fontSize: 48,
    fontWeight: "bold",
  },
  weatherDetails: {
    backgroundColor: "#FFFFFF4D",
    borderRadius: 12,
    padding: 16,
  },
  weatherIcon: {
    height: 50,
    width: 50,
    marginBottom: 8,
  },
  weatherText: {
    color: "#fff",
    fontSize: 14,
    textAlign: "center",
  },
  managementTitle: {
    fontSize: 24,
    color: "#3b82f6",
    marginBottom: 16,
    fontWeight: "bold",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "90%",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    width: "45%",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  cardText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  footer: {
    backgroundColor: "#3b82f6",
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16,
  },
  logoutButton: {
    backgroundColor: "#2DA0FA",
    marginTop: 30,
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    width: "86%",
  },
  logoutText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFF",
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#FFF",
  },
  title: {
    fontSize: 37,
    fontWeight: "bold",
    marginBottom: 20,
    marginTop: 8,
    textAlign: "center",
    color: "#004D7A",
  },
  pondItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 24,
    marginVertical: 20,
    borderRadius: 8,
    // shadowColor: "#000", // Màu bóng
    // shadowOpacity: 0.1, // Độ mờ bóng
    // shadowRadius: 3, // Kích thước bóng
    // elevation: 3, // Độ cao (bóng đổ trên Android)
    width: "88%",
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "#979797",
  },

  icon: {
    marginRight: 10,
  },
  pondText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    elevation: 5,
  },
  modalTitle: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },
  modalText: {
    fontSize: 20,
    marginBottom: 10,
  },
  label: {
    fontWeight: "bold",
    color: "#333",
  },
  closeButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#2DA0FA",
    borderRadius: 8,
  },
  closeButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default Home;
