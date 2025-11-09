import { FormFieldProps } from "@/components/ui/Ads/FormField";
import { Category, FlattenCategory, GroupedFields, RawCategoryField, TransformedField } from "@/types/category.type";

export const flattenCategories = (
  categories: Category[]
): Record<number, FlattenCategory> => {
  const categoryMap: Record<number, FlattenCategory> = {};

  const _flattenCategory = (category: Category) => {
    const categoryClone: FlattenCategory = {
      ...category,
      children: category.children.map(child => child.id)
    };
    categoryMap[category.id] = categoryClone;

    category.children?.forEach(_flattenCategory);
  };

  categories.forEach(_flattenCategory);
  return categoryMap;
};


const transformFieldToProps = (field: RawCategoryField): FormFieldProps | null => {
  switch (field.valueType) {
    case 'enum_multiple':
      const options = field.choices?.map(c => ({
        label: c.label,
        label_l1: c.label_l1,
        value: c.value
      })) ?? [];

      return {
        type: 'options',
        options,
        placeholder: 'Choose',
        label: field.name
      };
    case 'enum': {
      const options = field.choices?.map(c => ({
        label: c.label,
        label_l1: c.label_l1,
        value: c.value
      })) ?? [];
      
      return {
        type: field.choices?.length > 3 ? 'options' : 'radial',
        options,
        label: field.name,
      };
    }

    case 'integer':
      return {
        type: 'int',
        label: field.name
      };

    case 'float':
      return {
        type: 'float',
        label: field.name
      };

    case 'string':
      return {
        type: 'text',
        label: field.name
      };

    default:
      console.warn(`Unknown field type: ${field.valueType} for field: ${field.name}`);
      return null;
  }
};

export const transformFieldToComponent = (rawFields: RawCategoryField[]): TransformedField[] => {
  const result: TransformedField[] = [];

  for (const field of rawFields) {
    if (field.roles.includes("exclude_from_post_an_ad")) continue;

    const props = transformFieldToProps(field);

    if (!props) continue;

    result.push({ props, raw: field });
  }

  return result;
};


export const transformAndGroupFields = (rawFields: RawCategoryField[]): GroupedFields => {
  const grouped: Record<number, TransformedField[]> = {};

  for (const field of rawFields) {
    if (field.roles.includes("exclude_from_post_an_ad") || !field.paaSection) continue;

    const props = transformFieldToProps(field);

    if (!props) continue;

    const section = field.paaSection;

    if (!grouped[section]) {
      grouped[section] = [];
    }

    grouped[section].push({ props, raw: field });
  }

  // Object.keys(grouped).forEach(section => {
  //   grouped[Number(section)].sort((a, b) =>
  //     a.raw.displayPriority - b.raw.displayPriority
  //   );
  // });

  // Get sorted section numbers
  // const sectionOrder = Object.keys(grouped)
  //   .map(Number)
  //   .sort((a, b) => a - b);

  return {
    sections: grouped,
    totalSections:  Object.keys(grouped).length,
    sectionOrder: []
  };
};
