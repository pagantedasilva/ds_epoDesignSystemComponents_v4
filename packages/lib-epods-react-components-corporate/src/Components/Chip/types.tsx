export type ChipProps = {
  children?: React.ReactNode;
  theme?: 'light' | 'dark';
  outline?: boolean;
} & React.ComponentPropsWithRef<'span'>;
