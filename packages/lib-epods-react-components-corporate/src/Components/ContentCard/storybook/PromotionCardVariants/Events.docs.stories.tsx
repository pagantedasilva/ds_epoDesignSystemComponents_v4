import { DotView } from '@epo/epods-react-components/lib/Icons/DotView';
import { LocationOn } from '@epo/epods-react-components/lib/Icons/LocationOn';
import { ThumbUp } from '@epo/epods-react-components/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Implode } from '@epo/epods-react-components/src/Components/Implode';
import React from 'react';
import {
  ContentCard,
  ContentCardContent,
  ContentCardFooter,
  ContentCardKeyPoints,
  ContentCardTag,
  ContentCardTagSection,
} from '../..';
import { useStyletron } from '../../../../Themes';
import { CalendarBadge, CalendarBadgeDay, CalendarBadgeMonth } from '../../../CalendarBadge';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';
import { Tag } from '../../../Tag';

export default {
  title: 'Cards/Promotion Card/Variants/Events',
  component: ContentCard,
};

export const _Events = ({ ...args }: CardSubcomponentProps) => {
  const [css] = useStyletron();
  return (
    <ContentCard {...args}>
      <ContentCardTag>Event</ContentCardTag>
      <StorybookImageMock
        className={css({
          position: 'relative',
        })}
      >
        <CalendarBadge
          className={css({
            position: 'absolute',
            right: 'var(--epods--space-inset-xs)',
            bottom: 'var(--epods--space-inset-xs)',
          })}
        >
          <CalendarBadgeMonth>Jan</CalendarBadgeMonth>
          <CalendarBadgeDay>30</CalendarBadgeDay>
        </CalendarBadge>
      </StorybookImageMock>
      <ContentCardContent>
        <CardInformationSubcomponent>
          <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
            <div>30.01.2023</div>
            <div className="d-flex align-items-center text-nowrap">
              <ThumbUp className="m-xxxs" size="16px" /> 2
            </div>
          </Implode>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>Examination Matters 2023</CardTitleSubcomponent>
        <ContentCardKeyPoints>
          <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
            <div className="d-flex align-items-center text-nowrap">
              <LocationOn className="mr-xxxs" size="16px" />
              The Hague
            </div>
            <div className="d-flex align-items-center text-nowrap">
              <LocationOn className="mr-xxxs" size="16px" />
              Munich
            </div>
            <div className="d-flex align-items-center text-nowrap">
              <LocationOn className="mr-xxxs" size="16px" />
              Location 3
            </div>
          </Implode>
        </ContentCardKeyPoints>
        <ContentCardTagSection>
          <Tag className="m-0" closeable={false}>
            2023
          </Tag>
          <Tag className="m-0" closeable={false}>
            EPO Tech Day 2023
          </Tag>
          <Tag className="m-0" closeable={false}>
            Tag 3
          </Tag>
          <Tag className="m-0" closeable={false}>
            Tag 4
          </Tag>
        </ContentCardTagSection>
        <ContentCardFooter
          className={css({
            display: 'flex',
            alignItems: 'center',
            color: 'var(--epods--color-corporate-success-text)',
          })}
        >
          <DotView />
          <h6 className="m-0">Registration open</h6>
        </ContentCardFooter>
      </ContentCardContent>
    </ContentCard>
  );
};
