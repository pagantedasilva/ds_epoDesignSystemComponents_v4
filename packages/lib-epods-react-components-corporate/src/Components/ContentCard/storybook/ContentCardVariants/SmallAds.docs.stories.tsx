import { DotView } from '@epo/epods-react-components/lib/Icons/DotView';
import { LocalOffer } from '@epo/epods-react-components/lib/Icons/LocalOffer';
import { LocationOn } from '@epo/epods-react-components/lib/Icons/LocationOn';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Implode } from '@epo/epods-react-components/src/Components/Implode';
import React from 'react';
import {
  ContentCard,
  ContentCardButtonMenu,
  ContentCardContent,
  ContentCardFooter,
  ContentCardKeyPoints,
  ContentCardTag,
} from '../..';
import { useStyletron } from '../../../../Themes';
import { Button } from '../../../Button';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';

export default {
  title: 'Cards/Content Card/Variants/Small Ads',
  component: ContentCard,
};

export const _SmallAds = ({ ...args }: CardSubcomponentProps) => {
  const [css] = useStyletron();
  return (
    <ContentCard {...args}>
      <ContentCardTag>Small Ads</ContentCardTag>
      <ContentCardButtonMenu>
        <Button
          theme="secondary"
          iconAfter="play_arrow"
          aria-label="action_name"
          onlyIcon
          shape="pill"
          size="compact"
        />
        <Button theme="secondary" iconAfter="mode_edit" aria-label="action_name" onlyIcon shape="pill" size="compact" />
        <Button theme="secondary" iconAfter="delete" aria-label="action_name" onlyIcon shape="pill" size="compact" />
      </ContentCardButtonMenu>
      <StorybookImageMock />
      <ContentCardContent>
        <CardInformationSubcomponent>
          <div>30.01.2023</div>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>Mid century modern desk, made in Denmark</CardTitleSubcomponent>
        <CardTextSubcomponent>100€ (NB)</CardTextSubcomponent>
        <ContentCardKeyPoints>
          <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
            <div className="d-flex align-items-center text-nowrap">
              <LocationOn className="mr-xxxs" size="16px" />
              Munich
            </div>
            <div className="d-flex align-items-center text-nowrap">
              <LocalOffer className="mr-xxxs" size="16px" />
              Offer
            </div>
          </Implode>
        </ContentCardKeyPoints>
        <ContentCardFooter
          className={css({
            display: 'flex',
            alignItems: 'center',
            color: 'var(--epods--color-corporate-success-text)',
          })}
        >
          <DotView />
          <h6 className="m-0">Active</h6>
        </ContentCardFooter>
      </ContentCardContent>
    </ContentCard>
  );
};
