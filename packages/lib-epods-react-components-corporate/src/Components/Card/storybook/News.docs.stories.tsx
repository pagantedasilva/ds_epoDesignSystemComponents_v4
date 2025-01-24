import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import React from 'react';
import { Card, CardImage } from '..';
import { CardLabel } from '../../CardLabel';
import { Tag } from '../../Tag';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _News = () => {
  return (
    <Card shadow={false}>
      <CardImage url="https://picsum.photos/600/300">
        <div className="pt-m">
          <CardLabel>News</CardLabel>
        </div>
      </CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <div>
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
          <div className=" text-semibold c5s text-ds">by President</div>
        </div>
        <h5 className="my-0">Long night of museums in Munich</h5>
        <p className="my-0 display-card">
          Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...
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
