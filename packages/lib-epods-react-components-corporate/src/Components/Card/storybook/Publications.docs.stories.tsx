import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { BookOpenVariant } from '@epo/epods-svg-icons/lib/Icons/BookOpenVariant';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import React from 'react';
import { Card, CardImage } from '..';
import { useStyletron } from '../../../Themes';
import { CategoryLabel } from '../../CategoryLabel';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _Publications = () => {
  const [css] = useStyletron();
  return (
    <Card shadow={false}>
      <CardImage>
        <div className={'pt-m position-relative ' + css({ zIndex: 1 })}>
          <CategoryLabel>Publications</CategoryLabel>
        </div>
        <div
          className={
            'position-absolute d-flex justify-content-center align-items-center h-100 ' +
            css({
              top: '0',
              right: '50%',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(#99d7c9,#007387,#000000)',
              aspectRatio: '1 / 1.41',
            })
          }
        >
          <BookOpenVariant color="#BABEC1" size="60px" />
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
          Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...
        </p>
      </div>
    </Card>
  );
};
