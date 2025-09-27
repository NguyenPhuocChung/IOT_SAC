import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  addTransaction,
  clearTransactions,
  getTransactions,
} from "../../BaseURL/cost";

const ExpenseManagement = ({ navigation }) => {
  const [transactions, setTransactions] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Lấy dữ liệu từ API
  const fetchTransactions = async () => {
    try {
      const data = await getTransactions();
      setTransactions(data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  // Xử lý thêm giao dịch
  const handleAddTransaction = async () => {
    try {
      if (!amount || amount.trim() === "") {
        Alert.alert("Lỗi nhập liệu", "Các trường không được để trống.");
        return;
      }

      if (isNaN(amount) || parseFloat(amount) <= 0) {
        Alert.alert("Lỗi nhập liệu", "Vui lòng nhập một số hợp lệ cho số tiền");
        return;
      }

      if (
        modalType === "spent" &&
        (!description || description.trim().length < 1)
      ) {
        Alert.alert("Lỗi nhập liệu", "Các trường không được để trống.");
        return;
      }

      if (modalType === "spent" && amount && description) {
        await addTransaction({
          amountSpent: parseFloat(amount),
          description,
        });
      } else if (modalType === "received" && amount) {
        await addTransaction({
          amountReceived: parseFloat(amount),
        });
      }
      setAmount("");
      setDescription("");
      setIsModalVisible(false);
      fetchTransactions();
    } catch (error) {
      console.error("Error adding transaction:", error);
    }
  };

  const handleClearTransactions = async () => {
    console.log("Nút xóa được nhấn.");

    Alert.alert(
      "Xác nhận",
      "Bạn có chắc muốn xóa toàn bộ giao dịch?",
      [
        {
          text: "Hủy",
          style: "cancel",
          onPress: () => {
            console.log("Người dùng đã chọn Hủy.");
          },
        },
        {
          text: "Xóa",
          onPress: async () => {
            try {
              console.log("Bắt đầu xóa giao dịch...");
              await clearTransactions();
              Alert.alert("Thành công", "Toàn bộ giao dịch đã được xóa.");
              fetchTransactions();
              console.log("Đã xóa xong và làm mới danh sách.");
            } catch (error) {
              console.error("Lỗi khi xóa giao dịch:", error.message);
              Alert.alert(
                "Lỗi",
                "Không thể xóa giao dịch. Vui lòng thử lại sau."
              );
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  const renderSection = () => (
    <View>
      <Text style={styles.title}>Quản lý chi phí</Text>

      {/* Số tiền đã chi */}
      <View style={styles.section}>
        <View style={styles.boxHeader}>
          <Text style={styles.header}>
            <FontAwesome5 name="money-bill-wave" size={18} color="black" />
            {"  "}
            Số tiền đã chi
          </Text>
        </View>

        <View style={styles.box}>
          <FlatList
            data={transactions?.spentHistory || []}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.Item}>
                <Text style={styles.transactionText}>{item.description}</Text>
                <Text style={styles.transactionText}>
                  {item.amountSpent.toLocaleString()} VNĐ
                </Text>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.emptyInput}>Chưa có giao dịch nào</Text>
            }
            nestedScrollEnabled={true}
          />
          <TouchableOpacity
            style={styles.addButtonInsideBox}
            onPress={() => {
              setModalType("spent");
              setIsModalVisible(true);
            }}
          >
            <Text style={styles.addButtonText}>
              <FontAwesome6 name="add" size={23} color="white" />
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Số tiền đã thu */}
      <View style={styles.section}>
        <View style={styles.boxHeader}>
          <Text style={styles.header}>
            <MaterialCommunityIcons name="finance" size={24} color="black" />
            {"  "}
            Số tiền đã thu được
          </Text>
        </View>

        <View style={styles.box}>
          <View style={styles.Item}>
            <Text style={styles.transactionText}>Tổng số tiền đã thu</Text>
            <Text
              style={[
                styles.transactionText,
                !transactions?.totalReceived && styles.emptyText,
              ]}
            >
              {transactions?.totalReceived
                ? `${transactions.totalReceived.toLocaleString()} VNĐ`
                : "Chưa có giao dịch nào"}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.addButtonInsideBox}
            onPress={() => {
              setModalType("received");
              setIsModalVisible(true);
            }}
          >
            <Text style={styles.addButtonText}>
              <FontAwesome6 name="add" size={23} color="white" />
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tổng số tiền còn lại */}
      <View style={styles.section}>
        <View style={styles.boxHeader}>
          <Text style={styles.header}>
            <Text style={styles.header}>
              <View style={{ marginTop: 9 }}>
                <MaterialIcons
                  name="currency-exchange"
                  size={22}
                  color="black"
                />
              </View>
              {"  "}
              Tổng số tiền trong một vụ{" "}
            </Text>
          </Text>
        </View>
        <View style={styles.box}>
          <View style={styles.Item}>
            <Text style={styles.transactionText}>Tổng số tiền còn lại</Text>
            <Text
              style={[
                styles.transactionText,
                !transactions?.totalBalance && styles.emptyText,
              ]}
            >
              {transactions?.totalBalance
                ? `${transactions.totalBalance.toLocaleString()} VNĐ`
                : "Chưa có giao dịch nào"}
            </Text>
          </View>
        </View>
      </View>

      {/* Nút xóa toàn bộ giao dịch */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleClearTransactions}
      >
        <Text style={styles.buttonText}>Xóa toàn bộ giao dịch</Text>
      </TouchableOpacity>

      {/* Nút đánh giá và Phản hồi */}
      <TouchableOpacity
        style={{
          backgroundColor: "#2DA0FA",
          paddingVertical: 10,
          paddingHorizontal: 20,
          borderRadius: 8,
          marginTop: 20,
          alignSelf: "center",
        }}
        onPress={() => navigation.navigate("SupportUser")} // Điều hướng đến màn hình UserFeedback
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
          Đánh giá và Phản hồi
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={transactions?.spentHistory || []}
        keyExtractor={(item, index) => index.toString()}
        ListHeaderComponent={renderSection}
        nestedScrollEnabled
      />

      {/* Modal */}
      <Modal
        transparent={true}
        visible={isModalVisible}
        animationType="slide"
        onRequestClose={() => {
          setAmount("");
          setDescription("");
          setIsModalVisible(false);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {modalType === "spent" && (
              <TextInput
                style={styles.input}
                placeholder="Mô tả (Description)"
                value={description}
                onChangeText={setDescription}
              />
            )}
            <TextInput
              style={styles.input}
              placeholder={
                modalType === "spent"
                  ? "Số tiền đã chi (VNĐ)"
                  : "Số tiền đã thu (VNĐ)"
              }
              keyboardType="decimal-pad"
              autoCorrect={false}
              value={amount}
              onChangeText={setAmount}
            />
            <View style={styles.buttonRow}>
              <Button
                title="Hủy"
                color="red"
                onPress={() => {
                  setAmount("");
                  setDescription("");
                  setIsModalVisible(false);
                }}
              />
              <Button title="Xác nhận" onPress={handleAddTransaction} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  section: {
    marginBottom: 45,
  },
  header: {
    fontSize: 19,
    fontWeight: "bold",
    margin: 10,
  },
  transactionText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  addButtonInsideBox: {
    alignSelf: "center",
    margin: 10,
    backgroundColor: "#2DA0FA",
    width: 42,
    height: 42,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 24,
  },
  boxHeader: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#f9f9f9",
    marginBottom: 20,
  },
  box: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "white",
  },
  Item: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  emptyInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    color: "#666",
    fontStyle: "italic",
  },
  emptyText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    color: "#666",
    fontStyle: "italic",
    textAlign: "right",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  deleteButton: {
    backgroundColor: "red",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default ExpenseManagement;
