import React from 'react';
import { ContentCard, ContentCardContent, ContentCardTag } from '../..';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';

export default {
  title: 'Cards/Promotion Card/Variants/Press Release',
  component: ContentCard,
};

export const _PressRelease = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <ContentCardTag>Press Release</ContentCardTag>
      <StorybookImageMock />
      <ContentCardContent>
        <CardInformationSubcomponent>
          <div>19.11.2023</div>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>
          EPO Annual Review 2022 reflects organisation's rapid transformation
        </CardTitleSubcomponent>
        <CardTextSubcomponent>
          The EPO published its Annual Review 2022 today. The publication highlights a year of rapid transformatio...
        </CardTextSubcomponent>
      </ContentCardContent>
    </ContentCard>
  );
};
