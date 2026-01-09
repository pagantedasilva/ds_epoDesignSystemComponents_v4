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

export const Graphical = () => {
  const [css] = useStyletron();
  return (
    <Card shadow={false}>
      <CardImage url="https://picsum.photos/600/300">
        <div className="pt-m">
          <CategoryLabel>Photos</CategoryLabel>
        </div>
        <div className={`position-absolute mr-xs mt-xs d-flex gap-xs ${css({ right: '0', top: '0' })}`}>
          <Button theme="secondary" iconAfter="zoom_in" aria-label="Zoom in" onlyIcon shape="circular" size="small" />
          <Button
            theme="secondary"
            iconAfter="more_horiz"
            aria-label="More options"
            onlyIcon
            shape="circular"
            size="small"
          />
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <h5 className="my-0">EPO & the world of tomorrow</h5>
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
