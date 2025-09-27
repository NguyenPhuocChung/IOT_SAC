#include <ESP8266WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include <OneWire.h>
#include <DallasTemperature.h>

// Thông tin mạng WiFi
const char* ssid = "chung";
const char* password = "12345678";

// Thông tin MQTT
const char* mqttServer = "b63947bc0aa64dfa86fe270d14cad12f.s1.eu.hivemq.cloud"; // Broker HiveMQ
const int mqttPort = 8883; // Cổng TLS
const char* mqttClientID = "ESP8266_Client";
const char* mqttUsername = "chung"; // Thay bằng username của bạn
const char* mqttPassword = "Chungnp160902@"; // Thay bằng password của bạn

// Khai báo chân kết nối
#define PH_PIN A0
#define TEMP_PIN 2

// Khởi tạo cảm biến nhiệt độ DS18B20
OneWire oneWire(TEMP_PIN);
DallasTemperature sensors(&oneWire);

// Wi-Fi và MQTT
WiFiClientSecure espClient;
PubSubClient client(espClient);

// Hàm chuyển đổi điện áp thành giá trị pH
float voltage_to_pH(float voltage) {
  return 7 + ((2.5 - voltage) * 3.5);
}

void setup() {
  Serial.begin(115200);

  // Kết nối WiFi
  WiFi.begin(ssid, password);
  WiFi.mode(WIFI_STA);
  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.println("Đang kết nối WiFi...");
  }
  Serial.println("Đã kết nối WiFi!");

  // Kết nối MQTT qua TLS
  espClient.setInsecure(); // Sử dụng kết nối không có chứng chỉ
  client.setServer(mqttServer, mqttPort);
  while (!client.connected()) {
    if (client.connect(mqttClientID, mqttUsername, mqttPassword)) {
      Serial.println("Đã kết nối MQTT!");
    } else {
      Serial.print("Lỗi kết nối MQTT, mã lỗi: ");
      Serial.println(client.state());
      delay(2000);
    }
  }

  sensors.begin(); // Khởi động cảm biến nhiệt độ
}

void loop() {
  // Đọc giá trị từ cảm biến pH
  int analogValue = analogRead(PH_PIN);
  float voltage = (analogValue * 3.3) / 1023.0; // Chuyển đổi giá trị analog sang điện áp
  float pH = voltage_to_pH(voltage); // Tính toán giá trị pH

  // Đọc nhiệt độ từ cảm biến DS18B20
  sensors.requestTemperatures();
  float temperature = sensors.getTempCByIndex(0); // Đọc nhiệt độ (°C)

  // Hiển thị thông tin lên Serial Monitor
  Serial.print("Giá trị pH: ");
  Serial.println(pH);
  Serial.print("Nhiệt độ (°C): ");
  Serial.println(temperature);

  // Gửi dữ liệu qua MQTT
  String payload = "pH: " + String(pH) + ", Nhiệt độ: " + String(temperature);
  client.publish("sensor/data", payload.c_str());

  // Kiểm tra kết nối MQTT
  if (!client.connected()) {
    while (!client.connected()) {
      if (client.connect(mqttClientID, mqttUsername, mqttPassword)) {
        Serial.println("Đã kết nối lại MQTT!");
      } else {
        Serial.print("Lỗi kết nối lại MQTT, mã lỗi: ");
        Serial.println(client.state());
        delay(2000);
      }
    }
  }

  client.loop(); // Duy trì kết nối MQTT
  delay(1000); // Chờ 1 giây trước khi lặp lại
}
