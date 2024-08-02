import { ThumbUp } from '@epo/epods-react-components/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Implode } from '@epo/epods-react-components/src/Components/Implode';
import React from 'react';
import { ContentCard, ContentCardContent, ContentCardTag, ContentCardTagSection } from '../..';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';
import { Tag } from '../../../Tag';

export default {
  title: 'Cards/Content Card/Variants/News',
  component: ContentCard,
};

export const _News = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <ContentCardTag>News</ContentCardTag>
      <StorybookImageMock />
      <ContentCardContent>
        <CardInformationSubcomponent>
          <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
            <div>30.01.2023</div>
            <div className="d-flex align-items-center text-nowrap">
              <ThumbUp className="m-xxxs" size="16px" /> 2
            </div>
          </Implode>
          <div>by President</div>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>Long night of museums in Munich</CardTitleSubcomponent>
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
