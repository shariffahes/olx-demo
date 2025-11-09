import { Theme } from "@/constants/theme";
import { useThemedStyles } from "@/contexts";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  item: any;
}

const getRowItems = (category: string, extraFields: Record<string, any>) => {
  if (category === 'properties') {
    return [
      {icon: 'bed', value: extraFields['rooms']},
      {icon: 'bathtub', value: extraFields['bathrooms']},
      {icon: 'straighten', value: extraFields['ft']},
    ]
  }
  if (category === 'vehicles') {
    return [
      {icon: 'calendar-month', value: extraFields['year']},,
      {icon: 'route', value: extraFields['mileage'] + 'km'},
      {icon: 'local-gas-station', value: extraFields['transmission']},
    ]
  }
  return []
}

export const ListingCard: React.FC<Props> = ({item}) => {
  const styles = useThemedStyles(createStyles);

  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.cardWrapper}>
      <View style={styles.image}/>
      
      <View style={styles.content}>
        <View style={[styles.row, styles.justifyBetween]}>
          <Text style={styles.priceText}>USD {item.price}</Text>
          <Pressable>
            <MaterialIcons name='favorite-outline' size={22} />
          </Pressable>
        </View>

        <Text numberOfLines={1} ellipsizeMode="tail">{item.title}</Text>

        <View style={[styles.row, {gap: 12, marginVertical: 4}]}>
          {getRowItems(item.category, item.extraFields).map(i => {
            return (
              <View key={i?.icon} style={styles.row}>
                {/*@ts-ignore */}
                <MaterialIcons name={i?.icon} size={15} color={'#48484a'}/>
                {/*@ts-ignore */}
                <Text style={styles.infoText}>{i.value}</Text>
              </View>
            )
          })}
        </View>
        
        <Text>{item.town?.name}, {item.city?.name}</Text>
      </View>
    </TouchableOpacity>
  )
}

const createStyles = ({colors, spacing, typography}: Theme) => (StyleSheet.create({
  cardWrapper: {
    width: 230,
    borderWidth: 1,
    borderRadius: spacing.sm,
    borderColor: '#cececed0'
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: colors.background.tertiary,
    marginBottom: spacing.md1,
    borderTopLeftRadius: spacing.sm,
    borderTopRightRadius: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs
  },
  justifyBetween: {
    justifyContent: 'space-between',
  },
  priceText: {
    fontWeight: typography.weights.bold,
    color: colors.text.red,
  },
  content: {
    paddingHorizontal: spacing.md1,
    paddingBottom: spacing.md,
  },
  infoText: {
    fontWeight: typography.weights.bold,
    color: '#48484a'
  }
})
);