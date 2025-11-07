import { useRef } from "react"
import { Dimensions, FlatList, View } from "react-native"

const SCREEN_WIDTH = Dimensions.get('window').width

const BannerItem = ({item}: {item: string}) => {
  return (
    <View style={{height: 200, width: SCREEN_WIDTH, backgroundColor: item}}>
      <View style={{width: 20, height: 10, backgroundColor: 'gold', alignSelf: 'flex-end'}}/>
    </View>
  )
}

export const Banner = () => {
  const flatListRef = useRef<FlatList>(null)
  const currentIndex = useRef(0)
  const data = ['red', 'blue', 'green', 'yellow']

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     currentIndex.current = (currentIndex.current + 1) % data.length

  //     flatListRef.current?.scrollToIndex({
  //       index: currentIndex.current,
  //       animated: true,
  //     })
  //   }, 3000) // Auto-scroll every 3 seconds

  //   return () => clearInterval(interval)
  // }, [])

  return (
    <FlatList
      ref={flatListRef}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      data={data}
      renderItem={({item}) => <BannerItem item={item} />}
      keyExtractor={(item, index) => index.toString()}
      // onScrollToIndexFailed={(info) => {
      //   // Handle scroll failure gracefully
      //   setTimeout(() => {
      //     flatListRef.current?.scrollToIndex({
      //       index: info.index,
      //       animated: true,
      //     })
      //   }, 100)
      // }}
    />
  )
}