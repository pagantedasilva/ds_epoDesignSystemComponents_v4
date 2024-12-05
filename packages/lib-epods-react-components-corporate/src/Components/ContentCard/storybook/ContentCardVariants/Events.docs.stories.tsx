import React from 'react';
import {
  ContentCard,
  ContentCardContent,
  ContentCardFooter,
  ContentCardKeyPoints,
  ContentCardTag,
  ContentCardTagSection,
} from '../..';
import { CalendarBadge, CalendarBadgeDay, CalendarBadgeMonth } from '../../../CalendarBadge';
import { DotView } from '@epo/epods-svg-icons/lib/Icons/DotView';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { LocationOn } from '@epo/epods-svg-icons/lib/Icons/LocationOn';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { useStyletron } from '../../../../Themes';
import { Tag } from '../../../Tag';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { Card } from '../../../Card';
import { CardLabel } from '../../../CardLabel';

export default {
  title: 'Cards/Content Card/Variants/Events',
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

export const _Events2 = ({ ...args }: CardSubcomponentProps) => {
  const [css] = useStyletron();
  return (
    <Card {...args} className="p-0" style={{ maxWidth: '400px' }}>
      <Label position="left" className="mt-m position-absolute" style={{ zIndex: '1' }}>
        Event
      </Label>

      <StorybookImageMock className="position-relative">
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
        <div>
          <Implode
            separator={<MIcon icon="dot_view" size="11px" />}
            className="flex-wrap"
            listClassName="flex-wrap c5s text-muted text-semibold"
          >
            <div>30.01.2023</div>
            <div className="d-flex align-items-center text-nowrap">
              <ThumbUp className="m-xxxs" size="16px" /> 2
            </div>
          </Implode>
        </div>
        <h5 className="mb-xs mt-0">Examination Matters 2023</h5>
        <div className="c5s text-semibold">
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
        </div>
        <div className="d-flex gap-xs mt-s">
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
        </div>
        <div className="d-flex align-items-center text-success mt-xs pt-m border-top">
          <DotView />
          <h6 className="m-0">Registration open</h6>
        </div>
      </ContentCardContent>
    </Card>
  );
};
