import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CategoryItem } from "./CategoryItem";
import { ListingCard } from "./ListingCard";

interface Props {
  title: string;
  data: any[];
  vertical?: boolean;
  renderItem?: ({item, index}: {item: any, index: number}) => React.ReactElement;
  itemType?: 'category' | 'listing' | 'custom';
  onItemPress?: (item: any) => void;
  onSeeAll?: () => void;
}

const renderCategory = ({item}: {item: any}) => <CategoryItem item={item} />;
const renderListing = ({item}: {item: any}) => <ListingCard item={item} />;

export const Section: React.FC<Props> = ({
  title,
  data,
  renderItem,
  vertical,
  itemType = 'custom',
  onItemPress,
  onSeeAll,
}) => {

  const getDefaultRenderer = () => {
    switch (itemType) {
      case 'category':
        return renderCategory;
      case 'listing':
        return renderListing;
      default:
        return renderItem;
    }
  };

  const renderer = renderItem || getDefaultRenderer();

  return (
    <View>
      <View style={{paddingHorizontal: 12, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
        <Text style={styles.sectionTitle}>
          {title}
        </Text>
        {onSeeAll && (
          <TouchableOpacity onPress={onSeeAll}>
            <Text style={{textDecorationLine: 'underline'}}>See All</Text>
          </TouchableOpacity>
        )}
        {!onSeeAll && (
          <TouchableOpacity>
            <Text style={{textDecorationLine: 'underline'}}>See All</Text>
          </TouchableOpacity>
        )}
      </View>
      <FlatList
        horizontal={!vertical}
        showsHorizontalScrollIndicator={false}
        data={data}
        renderItem={renderer}
        contentContainerStyle={{paddingHorizontal: 12, gap: 12}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
  },
})