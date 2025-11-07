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

export interface CategorySlice {
  categories: Category[];
  loading: boolean;
  error: string | null;
}