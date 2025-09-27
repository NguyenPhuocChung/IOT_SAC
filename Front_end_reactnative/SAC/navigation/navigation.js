import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import FlashMessage from "react-native-flash-message";
import Icon from "react-native-vector-icons/MaterialIcons";
import ResetPasswordScreen from "../auth/enterNewPassWord";
import ForgotPasswordScreen from "../auth/forgotPassword";
import Login from "../auth/login";
import Register from "../auth/register";
import Verify from "../auth/verify";
import AccountScreen from "../component/account/AccountScreen";
import UpdatePasswordScreen from "../component/account/updatepassword";
import Analysis from "../component/analysis/Analysis";
import AnalysisByImg from "../component/analysis/AnalysisByImages";
import Chat from "../component/Chat/chat";
import detailDocument from "../component/document/detailDocument";
import DocumentScreen from "../component/document/document";
import ExpenseManagement from "../component/expensive/expensiveManager";
import Home from "../component/home/home";
import SupportUser from "../component/home/SuportUser";
import NotificationsScreen from "../component/notification/notification";
import AddInForPond from "../component/pond/addInforPond";
import AddPond from "../component/pond/addPond";
import ManagePond from "../component/pond/Pond";
// Tạo Tab Navigator
const Tab = createBottomTabNavigator();
const headerShown = () => {
  return {
    headerShown: false,
  };
};
const MainTabScreen = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarStyle: {
        backgroundColor: "#2DA0FA",
      },

      tabBarActiveTintColor: "yellow",
      tabBarInactiveTintColor: "white",
      tabBarIcon: ({ color, size }) => {
        let iconName;

        if (route.name === "Trang chủ") {
          iconName = "house";
        } else if (route.name === "Nhắn tin") {
          iconName = "forum";
        } else if (route.name === "Thông báo") {
          iconName = "notifications";
        } else if (route.name === "Tài khoản") {
          iconName = "person";
        }

        return <Icon name={iconName} size={size} color={color} />;
      },
    })}
  >
    {/* Các màn hình hiển thị trong Tab Navigator */}
    <Tab.Screen options={headerShown} name="Trang chủ" component={Home} />
    {/* đổi component */}
    <Tab.Screen name="Nhắn tin" component={Chat} />
    <Tab.Screen
      options={headerShown}
      name="Thông báo"
      component={NotificationsScreen}
    />
    <Tab.Screen name="Tài khoản" component={AccountScreen} />
  </Tab.Navigator>
);

// Tạo Stack Navigator
const Stack = createStackNavigator();
const Navigation = () => {
  return (
    <NavigationContainer>
      {/* use generate all */}
      <FlashMessage position="top" />

      <Stack.Navigator>
        {/* Màn hình Đăng nhập và Đăng ký */}
        <Stack.Screen
          options={{
            headerShown: false,
          }}
          name="Đăng nhập"
          component={Login}
        />
        <Stack.Screen
          options={{
            headerShown: false,
          }}
          name="Đăng ký"
          component={Register}
        />
        {/* Sau khi đăng nhập thành công, chuyển đến Tab Navigator */}
        <Stack.Screen
          options={{
            headerShown: false,
          }}
          name="Main"
          component={MainTabScreen}
        />
        {/* Màn hình AddPond không cần xuất hiện trong Tab Navigator, điều hướng đến đây */}
        <Stack.Screen
          name="AddPond"
          component={AddPond}
          options={{ tabBarButton: () => null, headerShown: false }} // Ẩn header và tab bar khi điều hướng
        />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="Verify" component={Verify} />
        <Stack.Screen name="UpdatePassword" component={UpdatePasswordScreen} />

        <Stack.Screen name="SupportUser" component={SupportUser} />
        <Stack.Screen name="newPassWord" component={ResetPasswordScreen} />
        <Stack.Screen name="Analysis" component={Analysis} />
        <Stack.Screen name="Quản lý ao" component={ManagePond} />
        <Stack.Screen
          options={{
            headerShown: false,
          }}
          name="addInforPond"
          component={AddInForPond}
        />
        <Stack.Screen name="Tài Liệu" component={DocumentScreen} />
        <Stack.Screen name="Chi tiết" component={detailDocument} />
        <Stack.Screen name="Chi tiêu" component={ExpenseManagement} />
        <Stack.Screen name="Phân tích ảnh" component={AnalysisByImg} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
