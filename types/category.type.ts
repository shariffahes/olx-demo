import { FormFieldProps } from "@/components/ui/Ads/FormField";

export interface Category {
  id: number;
  name: string;
  name_l1: string;
  externalID: string;
  slug: string;
  level: number;
  parentID: number | null;
  displayPriority: number;
  purpose: string;
  roles: string[];
  locationDepthLimits: {
    min: number;
    max: number;
  };
  statistics: {
    activeCount: number;
  };
  paaSections: null;
  templateConfigs:  null;
  templateHashes: null;
  children: Category[];
}

export interface FlattenCategory extends Omit<Category, 'children'> {
  children: number[];
}

export interface CategorySlice {
  categories: Category[];
  flattenedCategories: Record<number, FlattenCategory>;
  loading: boolean;
  error: string | null;
}

export interface RawCategoryField {
  choices: Choice[],
  attribute: string,
  categoryId: number,
  groupIndex: number,
  maxFieldFaceSize: number,
  seoTitle: Record<any, any>,
  paaSection: number,
  name: string,
  filterType: string,
  isMandatory: boolean,
  state: string,
  displayPriority: number,
  titlePriority: number,
  pathPriority: number,
  maxValue: number,
  minValue: number,
  minLength: number,
  maxLength: number,
  valueType: 'enum' | 'string' | 'integer' | 'float' | 'enum_multiple',
  id: string,
  roles: string[],
}

interface Choice {
  value: string,
  label: string,
  label_l1: string,
  slug: string,
  seoSlug: Record<string, any>,
  extraFields: Record<any, any>,
  id: string,
  displayPriority: number,
  popularityRand: number,
  roles: string[]
}

export interface TransformedField {
  props: FormFieldProps;
  raw: RawCategoryField;
}

export interface GroupedFields {
  sections: Record<number, TransformedField[]>;
  totalSections: number;
  sectionOrder: number[];
}