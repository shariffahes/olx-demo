export interface ValidationRules {
  isMandatory?: boolean;
  minLength?: number;
  maxLength?: number;
  minValue?: number;
  maxValue?: number;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}