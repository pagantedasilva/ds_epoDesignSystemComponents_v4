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

export const Graphical = () => {
  const [css] = useStyletron();
  return (
    <Card shadow={false}>
      <CardImage url="https://picsum.photos/600/300">
        <div className="pt-m">
          <CardLabel>Photos</CardLabel>
        </div>
        <div className={`position-absolute mr-xs mt-xs d-flex gap-xs ${css({ right: '0', top: '0' })}`}>
          <Button
            theme="secondary"
            iconAfter="zoom_in"
            aria-label="action_name"
            onlyIcon
            shape="circular"
            size="small"
          />
          <Button
            theme="secondary"
            iconAfter="more_horiz"
            aria-label="action_name"
            onlyIcon
            shape="circular"
            size="small"
          />
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <h5 className="my-0">EPO & the world of tomorrow</h5>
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
