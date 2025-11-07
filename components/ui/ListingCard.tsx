import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  item: {label: string; image?: string};
}

export const ListingCard: React.FC<Props> = () => {
  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.cardWrapper}>
      <View style={styles.image}/>
      
      <View>
        <View style={[styles.row, styles.justifyBetween]}>
          <Text>USD 220,000</Text>
          <Pressable>
            <MaterialIcons name='favorite-outline' size={22} />
          </Pressable>
        </View>

        <Text numberOfLines={1} ellipsizeMode="tail">Apartment for Sale in Laranca sjjf</Text>

        <View style={[styles.row, {gap: 12, marginVertical: 4}]}>
          <View style={styles.row}>
            <MaterialIcons name="bed" size={15}/>
            <Text>2</Text>
          </View>
          <View style={styles.row}>
            <MaterialIcons name="bathtub" size={15}/>
            <Text>2</Text>
          </View>
          <View style={styles.row}>
            <MaterialIcons name="room" size={15}/>
            <Text>105</Text>
          </View>
        </View>
        
        <Text>Laranca Cyprus</Text>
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