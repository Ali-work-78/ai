import { FlatList } from "react-native";
import ProductCard from "../../../components/ProductCard/ProductCard";

export default function ProductsScreen() {
  return (
    <FlatList
      data={[1,2,3,4]}
      numColumns={2}
      renderItem={() => <ProductCard />}
    />
  );
}
