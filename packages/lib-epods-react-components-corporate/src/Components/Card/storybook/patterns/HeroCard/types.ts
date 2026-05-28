export type HeroCardButton = {
  label: string;
  link: string;
  target?: '_blank' | '_self';
  theme?: 'primary' | 'tertiary';
};

export type HeroCardProps = {
  imageSrc: string;
  imageAlt: string;
  headline: string;
  description: string;
  ctas: HeroCardButton[];
};

export type HeroCardMockDataItem = HeroCardProps & {
  id: number;
  label: string;
};
