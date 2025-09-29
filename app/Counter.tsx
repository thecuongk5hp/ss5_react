import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <View style={styles.countContainer}>
        <Text style={styles.countLabel}>Count</Text>
        <Text style={styles.countValue}>{count}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.increaseButton]}
          onPress={() => setCount((prev) => prev + 1)}
        >
          <Text style={styles.buttonText}>+ Tăng</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.decreaseButton]}
          onPress={() => setCount((prev) => prev - 1)}
        >
          <Text
            style={[styles.buttonText, status && styles.disabledButtonText]}
          >
            - Giảm
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  content: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 40,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#e9ecef",
    minWidth: 300,
  },
  countContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  countLabel: {
    fontSize: 18,
    color: "#6c757d",
    marginBottom: 10,
    fontWeight: "500",
  },
  countValue: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#495057",
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: 15,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 50,
  },
  increaseButton: {
    backgroundColor: "#28a745",
    shadowColor: "#28a745",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  decreaseButton: {
    backgroundColor: "#dc3545",
    shadowColor: "#dc3545",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  disabledButton: {
    backgroundColor: "#6c757d",
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  disabledButtonText: {
    color: "#adb5bd",
  },
});