export interface TagPropsBase {
  children?: React.ReactNode;
  /**
   * Defines the variant of the component
   */
  theme?: 'light' | 'dark';

  outline?: boolean;

  size?: 'default' | 'compact';

  closeable?: boolean;
  disabled?: boolean;
  isFocused?: boolean;
  isHovered?: boolean;
  //kind?: KIND[keyof KIND];
  //variant?: VARIANT[keyof VARIANT];
  //children?: React.ReactNode;
  title?: string;
  color?: string;
  //size?: SIZE[keyof SIZE];
  onActionClick?: (e: Event, children?: React.ReactNode) => any;
  onActionKeyDown?: (e: Event, children?: React.ReactNode) => any;
  onClick?: (event: Event) => any;
  onKeyDown?: (event: Event) => any;
  startEnhancer?: () => React.ReactNode;
}

export interface StyleTagProps extends Pick<TagPropsBase, 'size' | 'theme' | 'outline'> {}
