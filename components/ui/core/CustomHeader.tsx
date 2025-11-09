import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { I18nManager, Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  title: string;
  goBack: any;
  isSheet: boolean;
  RightHeader?: React.ReactNode;
}
export const CustomHeader: React.FC<Props> = ({title, goBack, isSheet, RightHeader}) => {
  return (
    <View style={[styles.wrapper, isSheet && styles.border]}>
      <View style={{flexDirection: 'row'}}>
        <Pressable onPress={goBack}>
         <MaterialIcons size={30} name={isSheet ? 'close' : I18nManager.isRTL ? "chevron-right" : "chevron-left"}/>
        </Pressable>
        <Text style={styles.title}>{title}</Text>
      </View>
      {RightHeader}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    padding: 12,
    paddingVertical: 8,
    gap: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
  },
  border: {
    borderBottomWidth: 2,
    borderBottomColor: '#efefef'
  }
})