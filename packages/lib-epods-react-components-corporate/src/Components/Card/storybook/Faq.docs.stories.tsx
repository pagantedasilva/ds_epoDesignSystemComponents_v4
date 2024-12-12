import React from 'react';
import { Card, CardImage } from '../../Card';
import { CardLabel } from '../../CardLabel';
import { Tag } from '../../Tag';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _FAQ = () => {
  return (
    <Card shadow={false}>
      <CardImage noImage>
        <div className="pt-m">
          <CardLabel>FAQ</CardLabel>
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <h5 className="my-0">EPO Annual Review 2022 reflects organisation's rapid transformation</h5>
        <p className="my-0 display-card">
          The EPO published its Annual Review 2022 today. The publication highlights a year of rapid transformatio...
        </p>
        <div className="d-flex gap-xs mt-s">
          <Tag closeable={false}>2023</Tag>
          <Tag closeable={false}>Statistics</Tag>
          <Tag closeable={false}>Tag 3</Tag>
          <Tag closeable={false}>Tag 4</Tag>
        </div>
      </div>
    </Card>
  );
};
