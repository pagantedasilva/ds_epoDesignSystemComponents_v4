export type LandscapeCardProps = {
  children?: React.ReactNode;
  theme?: 'default' | 'info';
  preHeader?;
  header?;
  buttons?;
  imageUrl?;
  aspectRatio?;
  overrides?: {
    style?: object;
  };
} & React.ComponentPropsWithRef<'div'>;

export type LandscapeCardImageProps = {
  children?: React.ReactNode;
  imageUrl?;
  aspectRatio?;
  overrides?: {
    style?: object;
  };
} & React.ComponentPropsWithRef<'div'>;

export type LandscapeCardPreHeaderProps = {
  children?: React.ReactNode;
  overrides?: {
    Root?: {
      style?: object;
    };
    Icon?: {
      style?: object;
      props?: object;
    };
    preTitle?: {
      style?: object;
      props?: object;
    };
  };
} & React.ComponentPropsWithRef<'div'>;

export type LandscapeCardHeaderProps = {
  children?: React.ReactNode;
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

export type LandscapeCardBodyProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
} & React.ComponentPropsWithRef<'div'>;

export type LandscapeCardButtonsProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
} & React.ComponentPropsWithRef<'div'>;
