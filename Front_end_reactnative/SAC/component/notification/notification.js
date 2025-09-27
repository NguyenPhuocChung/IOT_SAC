import React from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const NotificationsScreen = () => {
  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput placeholder="Tìm kiếm..." style={styles.searchInput} />
      </View>

      {/* Notification List */}
      <ScrollView contentContainerStyle={styles.notificationList}>
        <View style={styles.notificationItem}>
          <Icon name="briefcase" style={styles.icon} />
          <Text>Thông báo giá tôm hôm nay là 160/kg</Text>
        </View>
        <View style={styles.notificationItem}>
          <Icon
            name="exclamation-triangle"
            style={[styles.icon, styles.warningIcon]}
          />
          <Text>Cảnh báo độ mặn vượt quá ngưỡng tiêu chuẩn</Text>
        </View>
        <View style={styles.notificationItem}>
          <Icon name="briefcase" style={styles.icon} />
          <Text>Thông báo giá tôm hôm nay là 160/kg</Text>
        </View>
        <View style={styles.notificationItem}>
          <Icon name="briefcase" style={styles.icon} />
          <Text>Thông báo giá tôm hôm nay là 160/kg</Text>
        </View>
        <View style={styles.notificationItem}>
          <Icon name="briefcase" style={styles.icon} />
          <Text>Thông báo giá tôm hôm nay là 160/kg</Text>
        </View>
        <View style={styles.notificationItem}>
          <Icon name="briefcase" style={styles.icon} />
          <Text>Thông báo giá tôm hôm nay là 160/kg</Text>
        </View>
        <View style={styles.notificationItem}>
          <Icon name="briefcase" style={styles.icon} />
          <Text>Thông báo giá tôm hôm nay là 160/kg</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 16,
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchInput: {
    width: "100%",
    padding: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
  },
  notificationList: {
    flexGrow: 1,
    spaceBetween: 16,
  },
  notificationItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: "#FFFFFF",
  },
  icon: {
    fontSize: 20,
    marginRight: 16,
    color: "#374151",
  },
  warningIcon: {
    color: "#EF4444",
  },
});

export default NotificationsScreen;
