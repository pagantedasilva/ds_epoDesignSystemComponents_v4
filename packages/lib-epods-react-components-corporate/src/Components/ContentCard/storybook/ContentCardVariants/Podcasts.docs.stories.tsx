import { ThumbUp } from '@epo/epods-react-components/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Implode } from '@epo/epods-react-components/src/Components/Implode';
import React from 'react';
import { ContentCard, ContentCardContent, ContentCardTag } from '../..';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';

export default {
  title: 'Cards/Content Card/Variants/Podcasts',
  component: ContentCard,
};

export const _Podcasts = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <ContentCardTag>Podcasts</ContentCardTag>
      <StorybookImageMock />
      <ContentCardContent>
        <CardInformationSubcomponent>
          <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
            <div>30.01.2023</div>
            <div className="d-flex align-items-center text-nowrap">
              <ThumbUp className="m-xxxs" size="16px" /> 2
            </div>
          </Implode>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>Long night of museums in Munich</CardTitleSubcomponent>
        <CardTextSubcomponent>
          Innovation and IP data are prototypical “big data” troves used by organisations for informed decision making
          and evidence-based policy development, Dolores Modic explains in her podcast.
        </CardTextSubcomponent>
      </ContentCardContent>
    </ContentCard>
  );
};
