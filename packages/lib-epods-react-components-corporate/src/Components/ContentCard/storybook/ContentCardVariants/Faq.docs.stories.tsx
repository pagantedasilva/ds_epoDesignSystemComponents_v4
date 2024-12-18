import React from 'react';
import { ContentCard, ContentCardContent, ContentCardNoMedia, ContentCardTag, ContentCardTagSection } from '../..';
import { Tag } from '../../../Tag';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';

export default {
  title: 'Cards/Content Card/Variants/FAQ',
  component: ContentCard,
};

export const _FAQ = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <ContentCardTag>FAQ</ContentCardTag>
      <ContentCardNoMedia />
      <ContentCardContent>
        <CardTitleSubcomponent>
          EPO Annual Review 2022 reflects organisation's rapid transformation
        </CardTitleSubcomponent>
        <CardTextSubcomponent>
          The EPO published its Annual Review 2022 today. The publication highlights a year of rapid transformatio...
        </CardTextSubcomponent>
        <ContentCardTagSection className="pb-0">
          <Tag className="m-0" closeable={false}>
            Award
          </Tag>
          <Tag className="m-0" closeable={false}>
            Tag 2
          </Tag>
          <Tag className="m-0" closeable={false}>
            Tag 3
          </Tag>
          <Tag className="m-0" closeable={false}>
            Tag 4
          </Tag>
        </ContentCardTagSection>
      </ContentCardContent>
    </ContentCard>
  );
};
