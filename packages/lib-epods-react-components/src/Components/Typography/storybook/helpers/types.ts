import { SizeType } from '../../types';

export type TypographyMetricRow = {
  groupKey: string;
  sizeKey: SizeType | 'default';
  fontFamily?: string;
  fontWeight?: string | number;
  fontSize?: string | number;
  lineHeight?: string | number;
  color?: string | number;
  marginBottom?: string | number;
};
