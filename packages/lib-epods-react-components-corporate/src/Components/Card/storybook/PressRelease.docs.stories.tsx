import React from 'react';
import { Card, CardImage } from '..';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { CardLabel } from '../../CardLabel';
import { Tag } from '../../Tag';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const PressRelease = () => {
  const [css] = useStyletron();
  return (
    <Card shadow={false}>
      <CardImage noImage>
        <div className="pt-m">
          <CardLabel>Press Release</CardLabel>
          <Button
            className={`position-absolute mr-m ${css({ right: '0' })}`}
            theme="secondary"
            aria-label="More options"
            shape="circular"
            size="small"
            onlyIcon
            iconBefore={'more_horiz'}
          />
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <div className="text-semibold c5s text-ds">19.11.2023</div>
        <h5 className="my-0">EPO Annual Review 2022 reflects organisation's rapid transformation</h5>
        <p className="my-0 display-card">
          The EPO published its Annual Review 2022 today. The publication highlights a year of rapid transformatio...
        </p>
        <div className="d-flex gap-xs mt-s">
          <Tag closeable={false} size="compact">
            2023
          </Tag>
          <Tag closeable={false} size="compact">
            Statistics
          </Tag>
          <Tag closeable={false} size="compact">
            Tag 3
          </Tag>
          <Tag closeable={false} size="compact">
            Tag 4
          </Tag>
        </div>
      </div>
    </Card>
  );
};
