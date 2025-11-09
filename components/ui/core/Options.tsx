import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { I18nManager, Pressable } from "react-native";
import { useOptionsBottomSheet } from "../OptionsBottomSheetProvider";
import { Input } from "./input";

export interface OptionProps {
  value?: string;
  options: { label: string; value: string, label_l1: string }[];
  onValueChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
}

export const Options: React.FC<OptionProps> = ({options, value, onValueChange, placeholder, error}) => {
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
        error={error}
        rightIcon={<MaterialIcons name={I18nManager.isRTL ? "chevron-left" : "chevron-right"} size={24} />}
      />
    </Pressable>
  );
};