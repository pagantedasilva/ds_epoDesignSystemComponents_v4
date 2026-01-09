import React from 'react';
import { Card, CardImage } from '..';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { CategoryLabel } from '../../CategoryLabel';
import { Chip } from '../../Chip';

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
          <CategoryLabel>Press Release</CategoryLabel>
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
          <Chip isDeletable={false} size="small">
            2023
          </Chip>
          <Chip isDeletable={false} size="small">
            Statistics
          </Chip>
          <Chip isDeletable={false} size="small">
            Chip 3
          </Chip>
          <Chip isDeletable={false} size="small">
            Chip 4
          </Chip>
        </div>
      </div>
    </Card>
  );
};
