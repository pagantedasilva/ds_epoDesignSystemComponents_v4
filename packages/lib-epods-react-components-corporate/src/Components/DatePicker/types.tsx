export type DatePickerProps = {
  children?: React.ReactNode;
  variant?: 'flyout' | 'month';
  dataType?: 'Single date' | 'Dates range';
  value?: Date | Date[] | null;
  error?: boolean;
  positive?: boolean;
  disabled?: boolean;
} & React.ComponentPropsWithRef<any>;
