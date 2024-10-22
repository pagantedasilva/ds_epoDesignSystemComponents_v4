export type LandscapeCardProps = {
  children?: React.ReactNode;
} & React.ComponentPropsWithRef<'div'>;

export type LandscapeCardImageProps = {
  children?: React.ReactNode;
  imageUrl?;
  aspectRatio?;
  maxHeight?;
} & React.ComponentPropsWithRef<'div'>;