import { ThumbsUp } from "lucide-react-native";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, liked && styles.likedButton]}
        onPress={() => setLiked(!liked)}
      >
        <ThumbsUp size={20} color={liked ? "#fff" : "#6c757d"} />
        <Text style={[styles.text, liked && styles.likedText]}>
          {liked ? "Liked" : "Like"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  likedButton: {
    backgroundColor: "#002affff",
    borderColor: "#282ea7ff",
  },
  text: {
    marginLeft: 8,
    fontSize: 16,
    color: "#666",
  },
  likedText: {
    color: "#fff",
  },
});