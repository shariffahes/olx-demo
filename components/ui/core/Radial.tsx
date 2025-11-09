import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface RadialProps {
  value?: string;
  options: { label: string; value: string, label_l1: string }[];
  onValueChange?: (value: string) => void; 
}

export const Radial: React.FC<RadialProps> = ({value, onValueChange, options}) => {
  return (
    <View style={styles.wrapper}>
      {options.map(option => {
        return (
          <Pressable onPress={() => onValueChange?.(option.value)} style={[styles.optionWrapper, value === option.value && styles.selected]} key={option.value}>
            <Text style={styles.label}>{option.label}</Text>
          </Pressable>
        )
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionWrapper: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#80808080'
  },
  label: {
  
  },
  selected: {
    backgroundColor: 'gold'
  }

});