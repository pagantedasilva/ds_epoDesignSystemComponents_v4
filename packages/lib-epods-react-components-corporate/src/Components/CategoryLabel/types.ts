export interface CategoryLabelProps extends React.ComponentPropsWithRef<'span'> {
  /**
   * Content to display inside the label. Not used when `type` is `social-media`.
   */
  children?: React.ReactNode;
  /**
   * Sets the visual style and behavior of the label.
   * @default 'regular'
   */
  type?: 'regular' | 'special-promo' | 'social-media';
  /**
   * Specifies which social media platform icon to render.
   * Required when `type` is `social-media`.
   */
  platform?: 'Facebook' | 'Instagram' | 'LinkedIn' | 'TikTok' | 'Youtube' | 'X';
  /**
   * Specifies the position of the label.
   * For 'regular' and 'special-promo' types only.
   * @default 'left'
   */
  position?: 'left' | 'right';
}

type MediaIcon = NonNullable<CategoryLabelProps['platform']>;
type MediaValue = Exclude<MediaIcon, 'X'> | 'Twitter';

export const mediaIconMap = Object.fromEntries(
  (['Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'Youtube', 'X'] as MediaIcon[]).map((item) => [
    item,
    item === 'X' ? 'Twitter' : item,
  ])
) as Record<MediaIcon, MediaValue>;

export type RequiredProp<T extends keyof CategoryLabelProps> = NonNullable<CategoryLabelProps[T]>;
