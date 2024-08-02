import { ThumbUp } from '@epo/epods-react-components/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Implode } from '@epo/epods-react-components/src/Components/Implode';
import React from 'react';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardTag, ContentCardTagSection } from '../..';
import { Button } from '../../../Button';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';
import { Tag } from '../../../Tag';

export default {
  title: 'Cards/Content Card/Variants/Video Basic',
  component: ContentCard,
};

export const _VideoBasic = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <ContentCardTag>Video</ContentCardTag>
      <ContentCardButtonMenu>
        <Button
          theme="secondary"
          iconAfter="more_horiz"
          aria-label="action_name"
          onlyIcon
          shape="pill"
          size="compact"
        />
      </ContentCardButtonMenu>
      <StorybookImageMock />
      <ContentCardContent>
        <CardInformationSubcomponent>
          <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
            <div>23.01.2023</div>
            <div>10:30 min</div>
            <div className="d-flex align-items-center text-nowrap">
              <ThumbUp className="m-xxxs" size="16px" /> 2
            </div>
          </Implode>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>
          Animated infographic with highlights of the Patent Index - the annual statistics published by the European
          Patent Office (EPO)
        </CardTitleSubcomponent>
        <CardTextSubcomponent>
          Animated infographic with highlights of the Patent Index - the annual statistics published by the European
          Patent Office (EPO)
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
