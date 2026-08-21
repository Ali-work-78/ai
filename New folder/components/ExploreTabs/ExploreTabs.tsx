import { View, Text, Pressable } from "react-native"
import { useRouter } from "expo-router"

const tabs = [
  { name: "All", route: "/explore" },
  { name: "Reels", route: "/explore/reels" },
  { name: "Posts", route: "/explore/posts" },
  { name: "Products", route: "/explore/products" },
  { name: "Cafés", route: "/explore/cafes" },
  { name: "People", route: "/explore/people" },
]

export default function ExploreTabs() {
  const router = useRouter()

  return (
    <View className="flex-row px-4 py-2 bg-cream">
      {tabs.map((t) => (
        <Pressable
          key={t.name}
          onPress={() => router.push(t.route)}
          className="mr-4"
        >
          <Text className="text-coffee font-semibold">
            {t.name}
          </Text>
        </Pressable>
      ))}
    </View>
  )
}
