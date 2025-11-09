import { FormFieldProps } from "@/components/ui/Ads/FormField";
import { i18n } from "@/i18n/i18n";
import { Category, FlattenCategory, GroupedFields, RawCategoryField, TransformedField } from "@/types/category.type";

export const sleep = (time: number) => {
  return new Promise(
    (resolve) => {
      setTimeout(() => {
        resolve(null)
      }, time ?? 5000);
    }
  );
}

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

const _transformFieldToProps = (field: RawCategoryField): FormFieldProps | null => {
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
        placeholder: i18n.t('choose'),
        label: field.name,
        multiple: true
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

const _getCustomFields = (sectionNumber: number): TransformedField[] => [
  {
    props: {
      type: 'text',
      label: i18n.t('ad_title'),
    },
    //@ts-ignore
    raw: {
      id: 'custom_title',
      name: i18n.t('ad_title'),
      valueType: 'string',
      isMandatory: true,
      displayPriority: 1,
      paaSection: sectionNumber,
      roles: [],
      maxLength: 100,
    }
  },
  {
    props: {
      type: 'text',
      label: i18n.t('ad_description'),
    },
    //@ts-ignore
    raw: {
      id: 'custom_description',
      name: i18n.t('ad_description'),
      valueType: 'string',
      isMandatory: true,
      displayPriority: 2,
      paaSection: sectionNumber,
      roles: [],
      maxLength: 1000,
    }
  },
  {
    props: {
      type: 'text',
      label: i18n.t('location'),
    },
    //@ts-ignore
    raw: {
      id: 'custom_location',
      name: i18n.t('location'),
      valueType: 'string',
      isMandatory: true,
      displayPriority: 3,
      paaSection: sectionNumber,
      roles: [],
      maxLength: 100,
    }
  },
  {
    props: {
      type: 'text',
      label: i18n.t('your_name'),
    },
    //@ts-ignore
    raw: {
      id: 'custom_name',
      name: i18n.t('your_name'),
      valueType: 'string',
      isMandatory: true,
      displayPriority: 4,
      paaSection: sectionNumber,
      roles: [],
      maxLength: 50,
    }
  },
  {
    props: {
      type: 'int',
      label: i18n.t('your_number'),
    },
    //@ts-ignore
    raw: {
      id: 'custom_number',
      name: i18n.t('your_number'),
      valueType: 'string',
      isMandatory: true,
      displayPriority: 5,
      paaSection: sectionNumber,
      roles: [],
      maxLength: 8,
    }
  },
  {
    props: {
      type: 'radial',
      label: i18n.t('contact_method'),
      options: [
        { label_l1: 'الهاتف',  label: 'Phone', value: 'phone' },
        { label_l1: 'محادثة OLX', label: 'OLX Chat', value: 'olx_chat' },
        { label_l1: 'كلاهما', label: 'Both', value: 'both' },
      ],
    },
    //@ts-ignore
    raw: {
      id: 'custom_contact_method',
      name: i18n.t('contact_method'),
      valueType: 'enum',
      isMandatory: true,
      displayPriority: 6,
      paaSection: sectionNumber,
      roles: [],
    }
  }
];

export const transformAndGroupFields = (rawFields: RawCategoryField[]): GroupedFields => {
  const grouped: Record<number, TransformedField[]> = {};

  for (const field of rawFields) {
    if (field.roles.includes("exclude_from_post_an_ad")) continue;

    const props = _transformFieldToProps(field);

    if (!props) continue;

    const section = field.paaSection ?? 1;

    if (!grouped[section]) {
      grouped[section] = [];
    }

    grouped[section].push({ props, raw: field });
  }

  Object.keys(grouped).forEach(section => {
    grouped[Number(section)].sort((a, b) =>
      a.raw.displayPriority - b.raw.displayPriority
    );
  });

  const totalSections = Object.keys(grouped).length;
  const lastSection = totalSections + 1;

  grouped[lastSection] = _getCustomFields(lastSection);

  return {
    sections: grouped,
    totalSections: lastSection,
    sectionOrder: []
  };
};
