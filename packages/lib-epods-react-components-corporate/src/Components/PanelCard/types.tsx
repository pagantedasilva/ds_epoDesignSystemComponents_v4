export type PanelCardProps = {
  children?: React.ReactNode;
  theme?: 'default' | 'info';
  header?;
  headerIcon?;
  footer?;
  overrides?: {
    style?: object;
  };
} & React.ComponentPropsWithRef<'div'>;

export type PanelCardHeaderProps = {
  children?: React.ReactNode;
  headerIcon?: string;
  iconColor?: string;
  overrides?: {
    Root?: {
      style?: object;
    };
    Icon?: {
      style?: object;
      props?: object;
    };
    Title?: {
      style?: object;
      props?: object;
    };
  };
} & React.ComponentPropsWithRef<'div'>;

export type PanelCardBodyProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
} & React.ComponentPropsWithRef<'div'>;

export type PanelCardFooterProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
} & React.ComponentPropsWithRef<'div'>;
