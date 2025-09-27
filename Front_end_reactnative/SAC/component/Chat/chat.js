import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

export default function Chat() {
  const [isLoading, setIsLoading] = useState(true); // State để kiểm soát loading

  return (
    <View style={styles.container}>
      {/* Splash Screen khi WebView đang tải */}
      {isLoading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#2DA0FA" />
        </View>
      )}

      {/* WebView hiển thị nội dung chính */}
      <WebView
        originWhitelist={["*"]}
        source={{
          uri: `https://go.crisp.chat/chat/embed/?website_id=20720ee8-6ff2-4f43-a2e2-51b9a5259e2e`,
        }}
        style={styles.webview}
        onLoadEnd={() => setTimeout(() => setIsLoading(false), 2800)} // Giả lập loading thêm 2 giây
        onError={(e) =>
          console.error("WebView Load Error: ", e.nativeEvent.description)
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  loader: {
    ...StyleSheet.absoluteFillObject, // Phủ toàn bộ màn hình
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.7)", // Nền mờ
    zIndex: 999, // Đảm bảo hiển thị trên WebView
  },
  webview: {
    flex: 1,
  },
});
