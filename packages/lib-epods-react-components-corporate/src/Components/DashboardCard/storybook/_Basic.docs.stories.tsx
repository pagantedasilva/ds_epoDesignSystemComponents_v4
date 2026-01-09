import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import React from 'react';
import { DashboardCardCarousel } from '..';
import { Card, CardImage } from '../../Card';
import { CategoryLabel } from '../../CategoryLabel';
import { DashboardCardStandardProps } from '../types';

export default {
  title: 'Cards/Dashboard Card',
  component: DashboardCardCarousel,
  argTypes: {
    circular: {
      description: 'Set if the carousel loops',
      table: {
        type: {
          summary: 'Boolean',
        },
        defaultValue: {
          summary: true,
        },
      },
      defaultValue: true,
      control: { type: 'boolean' },
    },
    overrides: { table: { disable: false } },
  },
};

const storyCard = (likes: number) => {
  return (
    <Card key={`storybook-dashboard-card-${likes}`} border="none" shadow={false}>
      <CardImage url="https://picsum.photos/600/300">
        <div className="pt-m">
          <CategoryLabel>News</CategoryLabel>
        </div>
      </CardImage>
      <div className="mt-m mx-n-m1 d-flex flex-column gap-xs">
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
      </div>
    </Card>
  );
};

export const _DashboardCard = ({ ...args }: DashboardCardStandardProps) => {
  const mockLikes = [3, 5, 9];
  return (
    <div style={{ maxWidth: 'var(--epods--dashboardcard-root-width)' }}>
      <DashboardCardCarousel key={JSON.stringify(args)} {...args}>
        {mockLikes.map((likes) => storyCard(likes))}
      </DashboardCardCarousel>
    </div>
  );
};
