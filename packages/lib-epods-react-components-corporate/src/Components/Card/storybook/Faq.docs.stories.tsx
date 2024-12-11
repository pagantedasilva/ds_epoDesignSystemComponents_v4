import React from 'react';
import {
  ContentCard,
  ContentCardContent,
  ContentCardNoMedia,
  ContentCardTag,
  ContentCardTagSection,
} from '../../ContentCard';
import { Tag } from '../../Tag';
import { Card, CardImage } from '../../Card';
import { CardSubcomponentProps } from '../../CardSubcomponents/types';
import { CardTextSubcomponent } from '../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../CardSubcomponents/Title';
import { CardLabel } from '../../CardLabel';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _FAQ = ({ ...args }: CardSubcomponentProps) => {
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
        <ContentCardTagSection className="pb-0">
          <Tag closeable={false}>Award</Tag>
          <Tag closeable={false}>Tag 2</Tag>
          <Tag closeable={false}>Tag 3</Tag>
          <Tag closeable={false}>Tag 4</Tag>
        </ContentCardTagSection>
      </div>
    </Card>
  );
};
