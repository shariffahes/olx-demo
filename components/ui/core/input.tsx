import { Theme } from "@/constants/theme";
import { useTheme, useThemedStyles } from "@/contexts";
import React from "react";
import { Pressable, StyleSheet, Text, TextInput } from "react-native";

export interface InputProps extends React.ComponentProps<typeof TextInput> {
  icon?: React.ReactNode;
  onValueChange?: (value: string) => void;
  error?: string;
  rightIcon?: React.ReactNode;
}
export const Input: React.FC<InputProps> = ({icon, onValueChange, error, rightIcon, ...rest}) => {
  const styles = useThemedStyles(createStyles);
  const {colors} = useTheme();

  return (
    <>
    <Pressable style={[styles.wrapper, error && {borderColor: colors.state.error}]}>
      {icon}
      <TextInput style={[rest.style && rest.style, styles.inputStyle]} {...rest} onChangeText={onValueChange}/>
      {rightIcon}
    </Pressable>
    {error && <Text style={styles.error}>{error}</Text>}
    </>
  );
};

const createStyles = ({colors, typography, spacing}: Theme) => (StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  inputStyle: {
    paddingHorizontal: 8,
    flex: 1,
  },
  error: {
    color: colors.state.error,
    fontSize: typography.sizes.sm,
    paddingTop: spacing.xs
  }
})
);