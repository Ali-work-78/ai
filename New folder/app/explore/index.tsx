import { ScrollView } from "react-native";
import PostCard from "../../components/PostCard/PostCard";
import ProductCard from "../../components/ProductCard/ProductCard";
import CafeCard from "../../components/CafeCard";

export default function ExploreAll() {
  return (
    <ScrollView className="px-4">
      <PostCard />
      <ProductCard />
      <CafeCard />
    </ScrollView>
  );
}
