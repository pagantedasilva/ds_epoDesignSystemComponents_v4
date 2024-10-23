export type DatePickerProps = {
    children?: React.ReactNode;
    variant?: 'Calendar flyout' | 'Month-year-picker';
    dataType?: 'Single date' | 'Dates range';
    value?: string | undefined;
    error?: boolean;
    positive?: boolean;
    disabled?: boolean;
    autoFill?: boolean;
    labelText?: string | undefined;
    warningMessage?: string | undefined;
  } & React.ComponentPropsWithRef<'span'>;