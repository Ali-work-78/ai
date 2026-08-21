import { View } from "react-native";
import ExploreTabs from "../../components/ExploreTabs/ExploreTabs";
import { Slot } from "expo-router";

export default function ExploreLayout() {
  return (
    <View className="flex-1 bg-cream">
      <ExploreTabs />
      <Slot />
    </View>
  );
}
