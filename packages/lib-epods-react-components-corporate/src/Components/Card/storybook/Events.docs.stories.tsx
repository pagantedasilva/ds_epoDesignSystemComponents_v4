import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { DotView } from '@epo/epods-svg-icons/lib/Icons/DotView';
import { LocationOn } from '@epo/epods-svg-icons/lib/Icons/LocationOn';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import React from 'react';
import { useStyletron } from '../../../Themes';
import { CalendarBadge, CalendarBadgeDay, CalendarBadgeMonth } from '../../CalendarBadge';
import { Card, CardImage } from '../../Card';
import { CardLabel } from '../../CardLabel';
import { Tag } from '../../Tag';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _Events = () => {
  const [css] = useStyletron();
  return (
    <Card shadow={false}>
      <CardImage url="https://picsum.photos/600/300">
        <CardLabel position="left" className="mt-m position-absolute">
          Event
        </CardLabel>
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
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <div>
          <Implode
            separator={<MIcon icon="dot_view" size="11px" />}
            className="flex-wrap"
            listClassName="flex-wrap c5s text-ds text-semibold"
          >
            <div>30.01.2023</div>
            <div className="d-flex align-items-center text-nowrap">
              <ThumbUp className="m-xxxs" size="16px" /> 2
            </div>
          </Implode>
        </div>
        <h5 className="my-0">Examination Matters 2023</h5>
        <div className="c5s text-semibold my-xs">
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
        <div className="d-flex gap-xs my-xs">
          <Tag className="m-0" closeable={false} size="compact">
            2023
          </Tag>
          <Tag className="m-0" closeable={false} size="compact">
            EPO Tech Day 2023
          </Tag>
          <Tag className="m-0" closeable={false} size="compact">
            Tag 3
          </Tag>
          <Tag className="m-0" closeable={false} size="compact">
            Tag 4
          </Tag>
        </div>
      </div>
      <div className="d-flex align-items-center text-success mt-xs pt-m border-top">
        <DotView />
        <h6 className="m-0">Registration open</h6>
      </div>
    </Card>
  );
};
