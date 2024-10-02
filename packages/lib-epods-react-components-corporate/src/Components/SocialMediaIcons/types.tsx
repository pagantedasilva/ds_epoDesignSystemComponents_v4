export const SoMeIconsVariants = {
  FACEBOOK: 'Facebook',
  TWITTER: 'Twitter',
  LINKEDIN: 'LinkedIn',
  YOUTUBE: 'Youtube',
  TIKTOK: 'TikTok',
  INSTAGRAM: 'Instagram',
} as const;

export type SoMeIconsVariant = (typeof SoMeIconsVariants)[keyof typeof SoMeIconsVariants];

export type SocialMediaIconsProps = {
  soMeIconsVariant?: 'Facebook' | 'Twitter' | 'LinkedIn' | 'Youtube' | 'TikTok' | 'Instagram';
} & React.ComponentPropsWithRef<'span'>;
