export type BannerProps = {
  className?: string;
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
  imageUrl?: string;
  aspectRatio?: number | string;
  captionTitle?: string;
  captionDescription?: string;
  captionAction?: any;
  maxWidth?:number | string
  maxHeight?:number | string
};
