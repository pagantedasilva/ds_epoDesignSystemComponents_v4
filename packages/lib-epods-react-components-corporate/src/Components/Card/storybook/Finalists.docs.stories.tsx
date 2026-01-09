import React from 'react';
import { Card, CardImage } from '..';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { CategoryLabel } from '../../CategoryLabel';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _EIAFinalists = () => {
  const [css] = useStyletron();

  return (
    <Card shadow={false}>
      <CardImage url="https://picsum.photos/600/300">
        <div className="pt-m">
          <CategoryLabel>Finalist</CategoryLabel>
          <Button
            className={`position-absolute mr-m ${css({ right: '0' })}`}
            theme="secondary"
            aria-label="More options"
            shape="circular"
            size="compact"
            onlyIcon
            iconBefore={'more_horiz'}
          />
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <h5 className="my-0">EPO & the world of tomorrow</h5>
        <p className="my-0 display-card">
          Updates on public holidays, death insurance and the education & childcare reform
        </p>
      </div>
    </Card>
  );
};
