import { FlatList, Dimensions } from "react-native";
import ReelItem from "../../../components/ReelItem/ReelItem";

const { height } = Dimensions.get("window");

const reels = [
  { id: "1", video: "https://cdn.cafeos/reel1.mp4" },
  { id: "2", video: "https://cdn.cafeos/reel2.mp4" },
];

export default function ReelsScreen() {
  return (
    <FlatList
      data={reels}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <ReelItem video={item.video} height={height} />
      )}
    />
  );
}
