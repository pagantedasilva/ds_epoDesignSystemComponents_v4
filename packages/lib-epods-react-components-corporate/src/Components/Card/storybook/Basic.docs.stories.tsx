import React from 'react';
import { useStyletron } from '../../../Themes';
import { Card, CardImage } from '../../Card';
import { CategoryLabel } from '../../CategoryLabel';
import { Chip } from '../../Chip';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const Basic = () => {
  const [css] = useStyletron();
  return (
    <Card shadow={false}>
      <CardImage url="https://picsum.photos/600/300">
        <div className="pt-m">
          <CategoryLabel>Page</CategoryLabel>
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <h5 className="my-0">Report on e-GCC meeting</h5>
        <p className={`my-0 display-card`}>
          Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...
        </p>
        <div className="d-flex gap-s mt-s">
          <Chip isDeletable={false} size="small">
            2023
          </Chip>
          <Chip isDeletable={false} size="small">
            Statistics
          </Chip>
          <Chip isDeletable={false} size="small">
            Tag 3
          </Chip>
          <Chip isDeletable={false} size="small">
            Tag 4
          </Chip>
        </div>
      </div>
    </Card>
  );
};
