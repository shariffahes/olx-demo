import React from "react";
import { Pressable, StyleSheet, TextInput } from "react-native";

interface Props extends React.ComponentProps<typeof TextInput> {
  icon?: React.ReactNode;
}
export const Input: React.FC<Props> = ({icon, ...rest}) => {
  return (
    <Pressable style={styles.wrapper}>
      {icon}
      <TextInput style={[rest.style && rest.style, styles.inputStyle]} {...rest} />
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