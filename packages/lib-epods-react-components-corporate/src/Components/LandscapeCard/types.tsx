export type LandscapeCardProps = {
  children?: React.ReactNode;
  theme?: 'default' | 'info';
  preHeader?;
  header?;
  buttons?;
} & React.ComponentPropsWithRef<'div'>;

export type LandscapeCardImageProps = {
  children?: React.ReactNode;
  imageUrl?;
  aspectRatio?;
  maxHeight?;
} & React.ComponentPropsWithRef<'div'>;