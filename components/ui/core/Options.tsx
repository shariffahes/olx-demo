import React from "react";
import { Pressable } from "react-native";
import { Input } from "./input";
import { useOptionsBottomSheet } from "../OptionsBottomSheetProvider";

export interface OptionProps {
  value?: string;
  options: { label: string; value: string, label_l1: string }[];
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

export const Options: React.FC<OptionProps> = ({options, value, onValueChange, placeholder}) => {
  const { openOptionsBottomSheet } = useOptionsBottomSheet();

  const selectedOption = options.find(opt => opt.value === value);

  const handlePress = () => {
    openOptionsBottomSheet(
      options,
      value,
      (selectedValue) => {
        onValueChange?.(selectedValue);
      },
      placeholder
    );
  };

  return (
    <Pressable onPress={handlePress} pointerEvents="box-only">
      <Input
        value={selectedOption?.label}
        placeholder={placeholder ?? "Choose"}
        aria-disabled={true}
        editable={false}
      />
    </Pressable>
  );
};