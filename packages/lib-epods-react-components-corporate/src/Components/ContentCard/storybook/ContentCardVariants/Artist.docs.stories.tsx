import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import React from 'react';
import { ContentCard, ContentCardContent } from '../..';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';

export default {
  title: 'Cards/Content Card/Variants/Artist',
  component: ContentCard,
};

export const _Artist = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <StorybookImageMock />
      <ContentCardContent>
        <CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
      </ContentCardContent>
    </ContentCard>
  );
};
