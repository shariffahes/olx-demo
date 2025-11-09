import { i18n } from "@/i18n/i18n";
import { Category } from "@/types/category.type";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image } from "expo-image";
import React from "react";
import { I18nManager, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  item: Category;
  horizontal?: boolean;
  onPress?: () => void;
}
export const CategoryItem: React.FC<Props> = ({item, horizontal, onPress}) => {
  return (
    <TouchableOpacity onPress={onPress} style={[horizontal && styles.horizontalWrapper]}>
      <View style={[styles.wrapper, horizontal && {flexDirection: 'row', gap: 6, flex: 1, height: 'auto'}]}>
        <View style={[styles.circularContainer, horizontal && {width: 50, height: 50}]}>
          <Image source={{uri: ''}}/>
        </View>
        <Text style={[styles.label, horizontal && {fontSize: 16}]}>{i18n.locale === 'ar' ? item.name_l1 : item.name}</Text>
      </View>
     {horizontal &&
        <View style={{flex: 0.3, alignItems: 'flex-end'}}>
          <MaterialIcons name={I18nManager.isRTL ? "chevron-left" : "chevron-right"} size={24} />
        </View>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: 70,
    height: 120,
    alignItems: 'center',
    rowGap: 6,
  },
  horizontalWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  circularContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'gold',
    borderRadius: 30,
  },
  label: {
    textAlign: 'center',
    flexWrap: 'wrap',
    fontSize: 12,
  }
});
