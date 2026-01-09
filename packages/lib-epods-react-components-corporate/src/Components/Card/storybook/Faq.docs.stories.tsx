import React from 'react';
import { Card, CardImage } from '../../Card';
import { CategoryLabel } from '../../CategoryLabel';
import { Chip } from '../../Chip';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _FAQ = () => {
  return (
    <Card shadow={false}>
      <CardImage noImage>
        <div className="pt-m">
          <CategoryLabel>FAQ</CategoryLabel>
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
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
