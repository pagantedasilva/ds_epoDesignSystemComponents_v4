import { StyleObject } from 'src/Themes';

export type EventDateVariant = 'simple' | 'color';
export type EventDateType = 'date' | 'date-range' | 'month-range';

type EventDateStyle = {
  style?: StyleObject;
  month?: { style?: StyleObject };
  day?: { style?: StyleObject };
  range?: { style?: StyleObject };
};

export type EventDateProps = {
  /**
   * Visual variant of the component
   * @default 'simple'
   */
  variant: EventDateVariant;

  /**
   * Type of date display
   * @default 'date'
   */
  type: EventDateType;

  // For single date (type: 'date')
  /** Month to display for single date */
  month?: string;
  /** Date to display for single date */
  date?: string;

  // For ranges (type: 'date-range' | 'month-range')
  /** Start date for date-range */
  startDate?: string;
  /** End date for date-range */
  endDate?: string;
  /** Start month for ranges */
  startMonth?: string;
  /** End month for ranges */
  endMonth?: string;

  /** Children elements (optional, for custom content) */
  children?: React.ReactNode;

  /** Style overrides */
  overrides?: EventDateStyle;
} & React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export type EventDateContent = {
  rootClassName: string;
  monthContent: React.ReactNode;
  dayContent: React.ReactNode;
  monthClassName: string;
  dayClassName: string;
};

export type EventDateElement = {
  root: string;
  month: string;
  day: string;
};

export const EVENT_DATE_ELEMENTS = {
  root: 'root',
  month: 'month',
  day: 'day',
} as const;

export const EVENT_DATE_VARIANTS = {
  simple: 'simple',
  color: 'color',
} as const;

export const EVENT_DATE_TYPES = {
  date: 'date',
  'date-range': 'date-range',
  'month-range': 'month-range',
} as const;
