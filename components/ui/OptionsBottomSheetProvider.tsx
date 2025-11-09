import BottomSheet, { BottomSheetBackdrop, BottomSheetScrollView } from "@gorhom/bottom-sheet";
import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface OptionType {
  label: string;
  value: string;
  label_l1: string;
}

interface OptionsBottomSheetContextType {
  openOptionsBottomSheet: (options: OptionType[], currentValue: string | undefined, onSelect: (value: string) => void, title?: string) => void;
  closeOptionsBottomSheet: () => void;
}

const OptionsBottomSheetContext = createContext<OptionsBottomSheetContextType | undefined>(undefined);

export const useOptionsBottomSheet = () => {
  const context = useContext(OptionsBottomSheetContext);
  if (!context) {
    throw new Error("useOptionsBottomSheet must be used within OptionsBottomSheetProvider");
  }
  return context;
};

interface OptionsBottomSheetProviderProps {
  children: React.ReactNode;
}

export const OptionsBottomSheetProvider: React.FC<OptionsBottomSheetProviderProps> = ({ children }) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['50%', '75%'], []);

  const [options, setOptions] = useState<OptionType[]>([]);
  const [currentValue, setCurrentValue] = useState<string | undefined>();
  const [onSelectCallback, setOnSelectCallback] = useState<((value: string) => void) | undefined>();
  const [title, setTitle] = useState<string>("Choose an option");

  const openOptionsBottomSheet = useCallback((
    opts: OptionType[],
    value: string | undefined,
    onSelect: (value: string) => void,
    optionTitle?: string
  ) => {
    setOptions(opts);
    setCurrentValue(value);
    setOnSelectCallback(() => onSelect);
    setTitle(optionTitle ?? "Choose an option");
    bottomSheetRef.current?.expand();
  }, []);

  const closeOptionsBottomSheet = useCallback(() => {
    bottomSheetRef.current?.close();
  }, []);

  const handleSelectOption = useCallback((selectedValue: string) => {
    onSelectCallback?.(selectedValue);
    closeOptionsBottomSheet();
  }, [onSelectCallback, closeOptionsBottomSheet]);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  return (
    <OptionsBottomSheetContext.Provider value={{ openOptionsBottomSheet, closeOptionsBottomSheet }}>
      {children}
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.bottomSheetBackground}
      >
        <BottomSheetScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>{title}</Text>
          {options.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.optionItem,
                option.value === currentValue && styles.selectedOption
              ]}
              onPress={() => handleSelectOption(option.value)}
            >
              <Text style={[
                styles.optionLabel,
                option.value === currentValue && styles.selectedOptionLabel
              ]}>
                {option.label}
              </Text>
              {option.label_l1 && (
                <Text style={styles.optionLabelL1}>{option.label_l1}</Text>
              )}
            </TouchableOpacity>
          ))}
        </BottomSheetScrollView>
      </BottomSheet>
    </OptionsBottomSheetContext.Provider>
  );
};

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  optionItem: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  selectedOption: {
    backgroundColor: '#F0F9FF',
  },
  optionLabel: {
    fontSize: 16,
    color: '#333',
  },
  selectedOptionLabel: {
    fontWeight: '600',
    color: '#0066CC',
  },
  optionLabelL1: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});
