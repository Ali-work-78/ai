import { View, Text } from "react-native";
import { Video } from "expo-av";

export default function ReelItem({ video, height }) {
  return (
    <View style={{ height }}>
      <Video
        source={{ uri: video }}
        resizeMode="cover"
        shouldPlay
        isLooping
        style={{ width: "100%", height: "100%" }}
      />

      <View className="absolute right-4 bottom-28 items-center">
        <Text className="text-white text-xl">♥</Text>
        <Text className="text-white text-xl mt-5">💬</Text>
        <Text className="text-white text-xl mt-5">↗</Text>
        <Text className="text-white text-xl mt-5">🔖</Text>
      </View>

      <View className="absolute bottom-10 left-4">
        <Text className="text-white font-bold">@barista</Text>
        <Text className="text-white text-sm">
          Latte art tutorial ☕
        </Text>
      </View>
    </View>
  );
}
