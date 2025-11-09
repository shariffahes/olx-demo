import { Theme } from "@/constants/theme";
import { useThemedStyles } from "@/contexts";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface RadialProps {
  value?: string;
  options: { label: string; value: string, label_l1: string }[];
  onValueChange?: (value: string) => void;
  error?: string;
}

export const Radial: React.FC<RadialProps> = ({value, onValueChange, options, error}) => {
  const styles = useThemedStyles(createStyles);

  return (
    <>
    <View style={styles.wrapper}>
      {options.map(option => {
        return (
          <Pressable onPress={() => onValueChange?.(option.value)} style={[styles.optionWrapper, value === option.value && styles.selected, error && styles.errorBorder]} key={option.value}>
            <Text>{option.label}</Text>
          </Pressable>
        )
      })}
    </View>
    {error && <Text style={styles.error}>{error}</Text>}
    </>
   
  );
};

const createStyles = ({spacing, colors, typography, borderRadius}: Theme) => (StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionWrapper: {
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    padding: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#80808080'
  },
  selected: {
    backgroundColor: colors.secondary
  },
  errorBorder: {
    borderColor: colors.state.error,
  },
  error: {
    color: colors.state.error,
    fontSize: typography.sizes.sm,
    paddingTop: spacing.xs
  }
})
);