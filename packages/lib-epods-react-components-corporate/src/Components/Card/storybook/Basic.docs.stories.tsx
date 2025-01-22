import React from 'react';
import { useStyletron } from '../../../Themes';
import { Card, CardImage } from '../../Card';
import { CardLabel } from '../../CardLabel';
import { Tag } from '../../Tag';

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
          <CardLabel>Page</CardLabel>
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <h5 className="my-0">Report on e-GCC meeting</h5>
        <p className={`my-0 display-card`}>
          Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...
        </p>
        <div className="d-flex gap-s mt-s">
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
