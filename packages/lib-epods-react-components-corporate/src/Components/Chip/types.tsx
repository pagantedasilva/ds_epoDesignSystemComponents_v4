export type ChipProps = {
  children?: React.ReactNode;
  theme?: 'light' | 'dark';
  size?: 'tiny' | 'small' | 'medium';
  isDeletable?: boolean;
  isTruncated?: boolean;
  iconAfter?: string;
  iconBefore?: string;
  isDisabled?: boolean;
  onClick?: null | ((event: Event | React.SyntheticEvent<HTMLButtonElement>) => unknown);
  onKeyDown?: null | ((event: Event | React.SyntheticEvent<HTMLButtonElement>) => unknown);
  startEnhancer?: () => React.ReactNode;
} & React.ComponentPropsWithRef<'span'>;

export type GhostChipProps = Pick<ChipProps, 'size' | 'children'>;
