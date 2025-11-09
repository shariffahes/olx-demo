import { i18n } from "@/i18n/i18n";
import { ValidationResult, ValidationRules } from "@/types/validation.type";

export const validateField = (
  value: any,
  rules: ValidationRules,
  fieldType: 'text' | 'float' | 'int' | 'radial' | 'options'
): ValidationResult => {
  if (rules.isMandatory) {
    if (value === undefined || value === null || value === '') {
      return { isValid: false, error: i18n.t('field_empty')};
    }
  }

  if (value === undefined || value === null || value === '') {
    return { isValid: true };
  }

  switch (fieldType) {
    case 'text': {
      const stringValue = String(value);

      if (rules.minLength !== undefined && stringValue.length < rules.minLength) {
        return {
          isValid: false,
          error: `Minimum length is ${rules.minLength} characters`
        };
      }
      if (rules.maxLength !== undefined && stringValue.length > rules.maxLength) {
        return {
          isValid: false,
          error: `Maximum length is ${rules.maxLength} characters`
        };
      }
      break;
    }
    case 'int':
    case 'float': {
      const numericValue = Number(value);
      if (isNaN(numericValue)) {
        return { isValid: false, error: i18n.t('valid_number_error') };
      }
      if (rules.minValue !== undefined && numericValue < rules.minValue) {
        return {
          isValid: false,
          error: i18n.t('min_number_limit', {value: rules.minValue})
        };
      }

      if (rules.maxValue !== undefined && numericValue > rules.maxValue) {
        return {
          isValid: false,
          error: i18n.t('max_number_limit', {value: rules.maxValue})
        };
      }

      if (fieldType === 'int' && !Number.isInteger(numericValue)) {
        return { isValid: false, error: i18n.t('whole_number_error') };
      }
      break;
    }
    case 'radial':
    case 'options': {
      break;
    }
  }

  return { isValid: true };
};
