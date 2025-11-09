import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Input, InputProps } from "../core/input";
import { OptionProps, Options } from "../core/Options";
import { Radial, RadialProps } from "../core/Radial";

interface BaseProps {
  label?: string;
  value?: any;
  onChangeValue?: (value: any) => void;
  error?: string;
  isRequired?: boolean;
}

interface TextFieldProps extends BaseProps, Omit<InputProps, 'value' | 'onValueChange'> {
  type: 'text' | 'float' | 'int';
}

interface RadialFieldProps extends BaseProps, Omit<RadialProps, 'value' | 'onValueChange'> {
  type: 'radial';
}

interface OptionsFieldProps extends BaseProps, Omit<OptionProps, 'value' | 'onValueChange'> {
  type: 'options';
}

export type FormFieldProps = TextFieldProps | RadialFieldProps | OptionsFieldProps;

export const FormField: React.FC<FormFieldProps> = (props) => {
  const { label, type, value, onChangeValue, error } = props;

  const renderFieldByType = () => {
    switch (type) {
      case 'text':
      case 'float':
      case 'int': {
        const keyboard = type === 'float' ? 'decimal-pad' : type === 'int' ? 'number-pad' : 'default';
        return (
          <Input
            keyboardType={keyboard}
            {...props}
            value={value}
            onValueChange={onChangeValue}
            error={error}
          />
        );
      }
      case 'radial': {
        return (
          <Radial
            {...props}
            value={value}
            onValueChange={onChangeValue}
            error={error}
          />
        );
      }
      case 'options': {
        return (
          <Options
            {...props}
            value={value}
            onValueChange={onChangeValue}
            error={error}
          />
        );
      }
      default:
        return null;
    }
  }

  return (
    <View style={styles.sectionWrapper}>
      <Text style={styles.label}>{label} {props.isRequired && '*'}</Text>
      <View>
        {renderFieldByType()}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  sectionWrapper: {
    gap: 8,
    borderBottomColor: '#a3a3a341',
    borderBottomWidth: 0.8,
    paddingBottom: 24,
  },
  text: {
    textAlign: 'center',
    fontSize: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
  }
})