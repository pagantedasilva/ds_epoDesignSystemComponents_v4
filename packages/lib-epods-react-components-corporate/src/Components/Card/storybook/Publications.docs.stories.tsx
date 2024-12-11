import { BookOpenVariant } from '@epo/epods-svg-icons/lib/Icons/BookOpenVariant';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import React from 'react';
import { ContentCard, ContentCardContent, ContentCardTag } from '../../ContentCard';
import { useStyletron } from '../../../Themes';
import { CardInformationSubcomponent } from '../../CardSubcomponents/Information';
import { CardTextSubcomponent } from '../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../CardSubcomponents/types';
import { Card, CardImage } from '..';
import { CardLabel } from '../../CardLabel';
import { Tag } from '../../Tag';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _Publications = ({ ...args }: CardSubcomponentProps) => {
  const [css] = useStyletron();
  return (
    <Card shadow={false}>
      <ContentCardTag>Publications</ContentCardTag>
      <div
        className={css({
          height: '216px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#E9EEF1',
        })}
      >
        <div
          className={css({
            background: 'linear-gradient(#99d7c9,#007387,#000000)',
            height: '100%',
            aspectRatio: '1 / 1.41',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          })}
        >
          <BookOpenVariant color="#BABEC1" size="60px" />
        </div>
      </div>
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
