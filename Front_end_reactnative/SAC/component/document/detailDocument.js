import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { getDocumentByID } from "../../BaseURL/document";

const ShrimpProcessScreen = () => {
  const [document, setDocuments] = useState("");
  useEffect(() => {
    async () => {
      try {
        const responsive = await getDocumentByID();
        if (responsive) {
          setDocuments(responsive);
        } else {
          alert("Không tìm thấy tài liệu");
        }
      } catch (error) {
        console.error("Error fetching document:", error);
      }
    };
  });
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{document.description}</Text>

        {/* Step 1 */}
        <View style={styles.stepCard}>
          <Text style={styles.stepTitle}>Bước 1:</Text>
          <Text style={styles.stepText}>Chuẩn bị ao ương:</Text>
          <View style={styles.list}>
            <Text style={styles.listItem}>
              - Kiểm tra chất lượng nước (độ mặn, pH, oxy hòa tan).
            </Text>
            <Text style={styles.listItem}>
              - Cấy vi sinh vật có lợi vào nước để ổn định môi trường sinh thái.
            </Text>
            <Text style={styles.listItem}>
              - Thả tôm postlarvae (PL1), kiểm tra sự thích nghi và mật độ thả.
            </Text>
            <Text style={styles.listItem}>
              - Cung cấp thức ăn cho tôm từ 4 - 5 lần/ngày (thức ăn vi sinh hoặc
              thức ăn tôm giống).
            </Text>
          </View>
        </View>

        {/* Step 2 */}
        <View style={styles.stepCard}>
          <Text style={styles.stepTitle}>Bước 2:</Text>
          <Text style={styles.stepText}>Chuẩn bị ao ương:</Text>
          <View style={styles.list}>
            <Text style={styles.listItem}>
              - Kiểm tra chất lượng nước (độ mặn, pH, oxy hòa tan).
            </Text>
            <Text style={styles.listItem}>
              - Cấy vi sinh vật có lợi vào nước để ổn định môi trường sinh thái.
            </Text>
            <Text style={styles.listItem}>
              - Thả tôm postlarvae (PL1), kiểm tra sự thích nghi và mật độ thả.
            </Text>
            <Text style={styles.listItem}>
              - Cung cấp thức ăn cho tôm từ 4 - 5 lần/ngày (thức ăn vi sinh hoặc
              thức ăn tôm giống).
            </Text>
          </View>
        </View>

        {/* Step 3 */}
        <View style={styles.stepCardGray}>
          <Text style={styles.stepTitle}>Bước 3:</Text>
          <Text style={styles.stepText}>Chuẩn bị ao ương:</Text>
          <View style={styles.list}>
            <Text style={styles.listItem}>
              - Kiểm tra chất lượng nước (độ mặn, pH, oxy hòa tan).
            </Text>
            <Text style={styles.listItem}>
              - Cấy vi sinh vật có lợi vào nước để ổn định môi trường sinh thái.
            </Text>
            <Text style={styles.listItem}>
              - Thả tôm postlarvae (PL1), kiểm tra sự thích nghi và mật độ thả.
            </Text>
            <Text style={styles.listItem}>
              - Cung cấp thức ăn cho tôm từ 4 - 5 lần/ngày (thức ăn vi sinh hoặc
              thức ăn tôm giống).
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 16,
  },
  stepCard: {
    backgroundColor: "#E0F2FE",
    borderWidth: 2,
    borderColor: "#3B82F6",
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  stepCardGray: {
    backgroundColor: "#F3F4F6",
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  stepText: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 8,
  },
  list: {
    paddingLeft: 16,
  },
  listItem: {
    fontSize: 14,
    color: "#4B5563",
    marginBottom: 4,
  },
});

export default ShrimpProcessScreen;
