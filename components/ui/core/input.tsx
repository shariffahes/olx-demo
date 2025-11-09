import React from "react";
import { Pressable, StyleSheet, TextInput } from "react-native";

export interface InputProps extends React.ComponentProps<typeof TextInput> {
  icon?: React.ReactNode;
  onValueChange?: (value: string) => void;
}
export const Input: React.FC<InputProps> = ({icon, onValueChange, ...rest}) => {
  return (
    <Pressable style={styles.wrapper}>
      {icon}
      <TextInput style={[rest.style && rest.style, styles.inputStyle]} {...rest} onChangeText={onValueChange}/>
    </Pressable>
  );
};

const styles = StyleSheet.create({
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
  }
})