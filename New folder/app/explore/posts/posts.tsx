import { FlatList } from "react-native";
import PostCard from "../../../components/PostCard/PostCard";

export default function PostsScreen() {
  return (
    <FlatList
      data={[1,2,3,4,5]}
      numColumns={2}
      renderItem={() => <PostCard />}
    />
  );
}
