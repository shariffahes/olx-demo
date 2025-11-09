import { useTheme } from "@/contexts/ThemeContext"
import { Image } from "expo-image"
import React, { useMemo } from "react"
import { Dimensions, FlatList, StyleSheet } from "react-native"

const SCREEN_WIDTH = Dimensions.get('window').width

const BannerItem = ({item}: {item: string}) => {
  const { borderRadius } = useTheme();

  const styles = useMemo(() => createItemStyles(borderRadius), [borderRadius]);

  return (
    <Image source={{uri: item}} style={[styles.bannerItem, {backgroundColor: '#efefef'}]}/>
  )
}
interface Props {
  banners: string[]
}
export const Banner: React.FC<Props> = ({banners}) => {
  return (
    <FlatList
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      data={banners}
      renderItem={({item}) => <BannerItem item={item} />}
      keyExtractor={(_, index) => index.toString()}
    />
  )
}

const createItemStyles = (borderRadius: any) => StyleSheet.create({
  bannerItem: {
    height: 200,
    width: SCREEN_WIDTH,
    resizeMode: 'cover'
  },
  badge: {
    width: 20,
    height: 10,
    backgroundColor: 'gold',
    alignSelf: 'flex-end',
    borderRadius: borderRadius.xs,
  },
})