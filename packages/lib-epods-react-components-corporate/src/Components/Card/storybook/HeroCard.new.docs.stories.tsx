import React from 'react';
import { Card } from '../index';
import { HeroCardPattern, HeroCardProps } from './patterns/HeroCard';

const PATTERN_SOURCE_PATH = 'src/Components/Card/storybook/patterns/HeroCard';

const defaultProps: HeroCardProps = {
  imageSrc: 'https://picsum.photos/1376/551/',
  imageAlt: 'A scenic landscape',
  headline: 'We have only just begun',
  description: 'Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.',
  ctas: [
    { label: 'Read more', link: 'https://example.com/article-1', theme: 'primary' },
    { label: 'Learn more', link: 'https://example.com/article-1#more', theme: 'tertiary' },
  ],
};

export default {
  title: 'Information/Card/Variants',
  component: Card,
  parameters: {
    docs: {
      description: {
        component: `Hero Card pattern built from generic Card props and shared composition (media + overlay content + CTA group).\n\nPattern source: \`${PATTERN_SOURCE_PATH}\``,
      },
    },
  },
};

export const HeroCard = (args: HeroCardProps) => <HeroCardPattern {...args} />;

HeroCard.args = defaultProps;
