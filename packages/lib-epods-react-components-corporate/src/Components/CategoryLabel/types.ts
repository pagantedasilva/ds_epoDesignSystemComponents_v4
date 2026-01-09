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
}

type MediaIcon = NonNullable<CategoryLabelProps['platform']>;
type MediaValue = Exclude<MediaIcon, 'X'> | 'Twitter';

export const mediaIconMap = Object.fromEntries(
  (['Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'Youtube', 'X'] as MediaIcon[]).map((item) => [
    item,
    item === 'X' ? 'Twitter' : item,
  ])
) as Record<MediaIcon, MediaValue>;
