import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import BusinessCard from "./BusinessCard";
import Calculator from "./Calculator";
import ColorPicker from "./ColorPicker";
import Counter from "./Counter";
import LikeButton from "./LikeButton";
import LoginForm from "./LoginForm";
import TodoList from "./TodoList";
import TrafficLight from "./TrafficLight";

export default function RootLayout() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <BusinessCard
        avatarUrl="https://i.pravatar.cc/150?u=1"
        name="Phạm Trung Hiếu"
        title="Lập trình viên React Native"
        phoneNumber="0123456789"
      />

      <Counter />
      <LikeButton />
      <LoginForm />
      <TodoList />
      <Calculator />
      <TrafficLight />
      <ColorPicker />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
});