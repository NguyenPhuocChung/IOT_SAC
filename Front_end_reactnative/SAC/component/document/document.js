import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Collapsible from "react-native-collapsible";

const ShrimpFarming = () => {
  const [collapsed, setCollapsed] = useState({
    stage1: true,
    stage2: true,
    stage3: true,
  });

  const toggleCollapse = (stage) => {
    setCollapsed((prevState) => ({
      ...prevState,
      [stage]: !prevState[stage],
    }));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <TouchableOpacity
          onPress={() => toggleCollapse("stage1")}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            Giai đoạn I: Xử lý ao nuôi (Trước khi vèo tôm)
          </Text>
        </TouchableOpacity>
        <Collapsible collapsed={collapsed.stage1}>
          <View style={styles.details}>
            <Text style={styles.text}>
              Bước 1: Tháo cạn nước trong ao nuôi, sên vét đáy ao để loại bỏ các
              địch hại. Gia cố và lót bạt bờ ao để chống xói lở giúp hạn chế bị
              rò rỉ. Rào lưới để tránh các loài ký chủ trung gian gây bệnh từ
              ngoài vào. Tùy vào điều kiện và mật độ nuôi mà đáy ao nuôi có thể
              lót bạt nhằm hạn chế nước đục, giúp nâng cao độ hòa tan của oxy
              khi đó tôm tăng trưởng tốt hơn.
            </Text>
            <Text style={styles.text}>
              Bước 2: Bón vôi đá, tùy điều kiện pH trong đất mà bón. Sau khi bón
              vôi đá, tùy chất đất mà có thể sử dụng thêm vôi nông nghiệp. Có
              thể thêm khoáng vi lượng làm tăng độ kiềm đối với ao lâu năm,
              nghèo chất dinh dưỡng theo quy trình nuôi tôm sú .
            </Text>
            <Text style={styles.text}>
              Bước 3: Phơi đáy ao từ 5 - 7 ngày đến khi nứt chân chim thì lấy
              nước. Đối với những ao nuôi tôm không phơi được thì cần: bơm cạn
              hết nước, dùng máy đưa chất thải về góc cuối ao, bơm chất thải vào
              ao chứa thải, sau đó bón vôi đúng liều lượng như Bước 2. Sau đó
              cần cấp nước vào ao ngay ngày hôm sau để tránh xì phèn. Đối với ao
              mới: Ngâm rửa đáy ao khoảng 2 - 3 lần rồi xử lý.
            </Text>
            <Text style={styles.text}>
              Lấy và xử lý nước Bước 1: Lấy nước vào ao lắng (qua túi lọc), lắng
              từ 3 - 5 ngày. Bước 2: Cấp nước từ ao lắng sang ao nuôi (qua túi
              lọc) đạt 1,3 - 1,4 m; Chạy quạt thêm 3 ngày cho trứng và giáp xác
              nở. Bước 3: Xử lý Chlorine nồng độ 30 ppm (30 kg/1.000 m3 nước)
              hoặc TCCA 20 ppm vào buổi tối để diệt khuẩn. Bước 4: Xử lý EDTA
              liều 2 - 3 kg/1.000 m3 nước để khử các kim loại nặng và độ cứng
              nước ao. * Chạy quạt liên tục trong thời kỳ xử lý nước để phân hủy
              dư lượng Chlorine có trong ao nuôi.
            </Text>
          </View>
        </Collapsible>
      </View>

      <View style={styles.section}>
        <TouchableOpacity
          onPress={() => toggleCollapse("stage2")}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Giai đoạn II: Quá trình nuôi</Text>
        </TouchableOpacity>
        <Collapsible collapsed={collapsed.stage2}>
          <View style={styles.details}>
            <Text style={styles.text}>
              Bước 1. Lựa chọn và thả giống Chọn giống: Chọn tôm giống khỏe
              mạnh, không bị bệnh và rõ nguồn gốc . Thả giống: Thả tôm giống vào
              ao khi nhiệt độ nước ổn định, thường vào buổi sáng sớm hoặc chiều
              mát. Trước khi thả, cần ngâm túi tôm giống trong nước ao khoảng
              15-20 phút để tôm thích nghi với môi trường mớ
            </Text>
            <Text style={styles.text}>
              Bước 2 Chất lượng nước: Đảm bảo nước sạch, độ mặn từ 0.5 – 35,
              nhiệt độ từ 6 – 40°C. Duy trì mức oxy hòa tan trên 5mg/l. Thức ăn:
              Cung cấp thức ăn đủ dinh dưỡng, có nguồn gốc rõ ràng. Thức ăn cho
              tôm thẻ chân trắng cần đảm bảo cung cấp đủ chất dinh dưỡng để giúp
              tôm sinh trưởng và phát triển đều đặn.
            </Text>
            <Text style={styles.text}>
              Bước 3. Phòng ngừa và chữa trị bệnh Kiểm tra sức khỏe tôm: Thường
              xuyên kiểm tra tôm để phát hiện sớm các dấu hiệu bệnh. Phòng bệnh:
              Sử dụng các biện pháp phòng bệnh như bổ sung chế phẩm sinh học,
              duy trì môi trường nước tốt. Chữa trị bệnh: Khi phát hiện tôm bị
              bệnh, cần cách ly và điều trị kịp thời bằng các biện pháp thích
              hợp.
            </Text>
          </View>
        </Collapsible>
      </View>

      <View style={styles.section}>
        <TouchableOpacity
          onPress={() => toggleCollapse("stage3")}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Giai đoạn III: Thu hoạch</Text>
        </TouchableOpacity>
        <Collapsible collapsed={collapsed.stage3}>
          <View style={styles.details}>
            <Text style={styles.text}>
              Bước 1. Chuẩn bị trước khi thu hoạch Kiểm tra tôm: Trước khi thu
              hoạch, cần lấy mẫu tôm để kiểm tra kích cỡ, độ cứng, màu sắc. Đảm
              bảo tôm đạt các tiêu chí như tôm lột vỏ 5%, tôm mềm vỏ 5%, tôm có
              dị hình hoặc dị tật 5%, và đạt kích thước 60 – 80 con/kg1. Giảm
              mực nước: Giảm mực nước trong ao xuống khoảng 30-50% để dễ dàng
              thu hoạch.
            </Text>
            <Text style={styles.text}>
              Bước 2. Thời gian thu hoạch Thời gian lý tưởng: Thời gian lý tưởng
              để thu hoạch là từ 4 – 8 giờ sáng hoặc vào ban đêm khi nhiệt độ
              thấp, giúp hạn chế sốc nhiệt cho tôm. Khi tôm đã nuôi được 3 tháng
            </Text>
            <Text style={styles.text}>
              Bước 3. Phương pháp thu hoạch Dùng lưới kéo: Tháo cạn 30-50% lượng
              nước trong ao rồi dùng lưới kéo thu tôm theo từng phần diện tích
              ao. Đây là cách thu hoạch hiệu quả, tôm đạt chất lượng, ít bị dập
              vỏ. Thu hoạch bằng đăng chắn: Đối với mô hình nuôi tôm quảng canh,
              có thể lợi dụng tập tính bơi ngược dòng nước của tôm để dùng đăng
              chắn thu hoạch. Thu hoạch toàn bộ: Xả nước ao từ từ và thu tôm
              bằng lưới. Sau khi thu hoạch, cần vệ sinh ao nuôi để chuẩn bị cho
              vụ nuôi tiếp theo.
            </Text>
            <Text style={styles.text}>
              Bước 4. Bảo quản sau thu hoạch Dụng cụ bảo quản: Chuẩn bị đầy đủ
              các dụng cụ như tấm bạt, rổ, xô nhựa, nước sạch, thùng cách nhiệt,
              đá sạch để bảo quản tôm sau khi thu hoạch. Xử lý tôm: Sau khi thu
              hoạch, tôm cần được rửa sạch và bảo quản trong thùng cách nhiệt
              với đá để giữ tôm tươi lâu
            </Text>
          </View>
        </Collapsible>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5", // Lighter background color for the container
  },
  section: {
    marginBottom: 25,
  },
  button: {
    padding: 15,
    backgroundColor: "#4CAF50", // Vibrant green color for the button
    borderRadius: 8,
    shadowColor: "#000", // Adding shadow to the button
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  details: {
    backgroundColor: "#e0e0e0", // Lighter background color for collapsible content
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    shadowColor: "#000", // Adding shadow to the details section
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  text: {
    fontSize: 16,
    lineHeight: 22, // Increased line height for better readability
    color: "#333", // Dark color for text
    marginBottom: 10,
  },
});

export default ShrimpFarming;
