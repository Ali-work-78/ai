import { View, Text } from "react-native";

export default function ProductCard() {
  return (
    <View className="flex-1 m-2 bg-white rounded-2xl p-3">
      <View className="h-40 bg-latte rounded-xl" />
      <Text className="mt-2 text-coffee font-semibold">
        Ethiopian Beans
      </Text>
      <Text className="text-olive">$24</Text>
    </View>
  );
}
