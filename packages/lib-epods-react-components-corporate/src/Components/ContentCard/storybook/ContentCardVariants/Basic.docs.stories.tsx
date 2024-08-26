import React from 'react';
import { ContentCard, ContentCardContent, ContentCardTag, ContentCardTagSection } from '../..';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';
import { Tag } from '../../../Tag';

export default {
  title: 'Cards/Content Card/Basic',
  component: ContentCard,
};

export const _Basic = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <ContentCardTag>Page</ContentCardTag>
      <StorybookImageMock />
      <ContentCardContent>
        <CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
        <CardTextSubcomponent>
          Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...
        </CardTextSubcomponent>
        <ContentCardTagSection className="pb-0">
          <Tag className="m-0" closeable={false}>
            2023
          </Tag>
          <Tag className="m-0" closeable={false}>
            Statistics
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
