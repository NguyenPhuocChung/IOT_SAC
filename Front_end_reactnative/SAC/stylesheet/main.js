import { StyleSheet } from "react-native";

const main = StyleSheet.create({
  // Dùng flex row mặc định
  displayFlex: {
    flexDirection: "row",
    alignItems: "center",
  },

  // Căn giữa theo chiều ngang
  justifyContentCenter: {
    justifyContent: "center",
  },

  // Căn giữa theo chiều dọc
  justifyContentBetween: {
    justifyContent: "space-between",
  },

  // Dùng cho line ngăn cách
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#CBD5E0", // màu xám nhạt
  },

  // Container logo chung
  logoContainer: {
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  // Style logo chung
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    resizeMode: "cover",
  },
});

export default main;
