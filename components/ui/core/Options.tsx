import { i18n } from "@/i18n/i18n";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { I18nManager, Pressable } from "react-native";
import { useOptionsBottomSheet } from "../OptionsBottomSheetProvider";
import { Input } from "./input";

export interface OptionProps {
  value?: string | string[];
  options: { label: string; value: string, label_l1: string }[];
  onValueChange?: (value: string | string[]) => void;
  placeholder?: string;
  error?: string;
  multiple?: boolean;
}

export const Options: React.FC<OptionProps> = ({options, value, onValueChange, placeholder, error, multiple = false}) => {
  const { openOptionsBottomSheet } = useOptionsBottomSheet();

  const getDisplayValue = () => {
    if (!value) return undefined;

    if (multiple && Array.isArray(value)) {
      if (value.length === 0) return undefined;
      if (value.length === 1) {
        const option = options.find(opt => opt.value === value[0]);
        return option?.label;
      }

      return value.map(v => {
        const isArabic = i18n.locale === 'ar'
        const option = options.find(opt => opt.value === v)
        return isArabic ? (option?.label_l1 ?? option?.label) : option?.label
      }).join(', ');
    }

    const selectedOption = options.find(opt => opt.value === value);
    return selectedOption?.label;
  };

  const handlePress = () => {
    openOptionsBottomSheet(
      options,
      value,
      (newValue) => {
        onValueChange?.(newValue);
      },
      placeholder,
      multiple
    );
  };

  return (
    <Pressable onPress={handlePress} pointerEvents="box-only">
      <Input
        value={getDisplayValue()}
        placeholder={placeholder ?? "Choose"}
        aria-disabled={true}
        editable={false}
        error={error}
        rightIcon={<MaterialIcons name={I18nManager.isRTL ? "chevron-left" : "chevron-right"} size={24} />}
      />
    </Pressable>
  );
};