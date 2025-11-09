import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  item: any;
}

export const ListingCard: React.FC<Props> = ({item}) => {
  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.cardWrapper}>
      <View style={styles.image}/>
      
      <View>
        <View style={[styles.row, styles.justifyBetween]}>
          <Text>USD {item.price}</Text>
          <Pressable>
            <MaterialIcons name='favorite-outline' size={22} />
          </Pressable>
        </View>

        <Text numberOfLines={1} ellipsizeMode="tail">{item.title}</Text>

        <View style={[styles.row, {gap: 12, marginVertical: 4}]}>
          <View style={styles.row}>
            <MaterialIcons name="bed" size={15}/>
            <Text>{item.extraFields?.['rooms']}</Text>
          </View>
          <View style={styles.row}>
            <MaterialIcons name="bathtub" size={15}/>
            <Text>{item.extraFields?.['bathrooms']}</Text>
          </View>
          <View style={styles.row}>
            <MaterialIcons name="landscape" size={15}/>
            <Text>{item.extraFields?.['ft']}</Text>
          </View>
        </View>
        
        <Text>{item.town?.name}, {item.city?.name}</Text>
        <Text>2 days ago</Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  cardWrapper: {
    width: 230,
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: '#ccc',
    marginBottom: 12,
    borderRadius: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  justifyBetween: {
    justifyContent: 'space-between',
  }
})