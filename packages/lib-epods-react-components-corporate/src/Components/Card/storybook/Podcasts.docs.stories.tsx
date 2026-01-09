import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import React from 'react';
import { Card, CardImage } from '..';
import { CategoryLabel } from '../../CategoryLabel';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _Podcasts = () => {
  return (
    <Card shadow={false}>
      <CardImage url="https://picsum.photos/600/300">
        <div className="pt-m">
          <CategoryLabel>Podcasts</CategoryLabel>
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <Implode
          separator={<MIcon icon="dot_view" size="11px" />}
          className="flex-wrap"
          listClassName="flex-wrap text-semibold c5s text-ds"
        >
          <div>30.01.2023</div>
          <div className="d-flex align-items-center text-nowrap">
            <ThumbUp className="m-xxxs" size="16px" /> 2
          </div>
        </Implode>
        <h5 className="my-0">Long night of museums in Munich</h5>
        <p className="my-0 display-card">
          Innovation and IP data are prototypical “big data” troves used by organisations for informed decision making
          and evidence-based policy development, Dolores Modic explains in her podcast.
        </p>
      </div>
    </Card>
  );
};
