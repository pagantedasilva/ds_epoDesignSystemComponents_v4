import React from 'react';
import { InsertPhotoOutline } from '@epo/epods-react-components/lib/Icons/InsertPhotoOutline';
import { ThumbUp } from '@epo/epods-react-components/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { DashboardCardCarousel } from '..';
import { useStyletron } from '../../../Themes';
import { ContentCard } from '../../ContentCard';
import { DashboardCardStandardProps } from '../types';
import { CardTitleSubcomponent } from '../../CardSubcomponents/Title';
import { CardInformationSubcomponent } from '../../CardSubcomponents/Information';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';

export default {
  title: 'Cards/Dashboard Card',
  component: DashboardCardCarousel,
  argTypes: {
    infiniteLoop: {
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
    <ContentCard
      key={`storybook-dashboard-card-${likes}`}
      style={{ '--epods--contentcard-root-width': 'none', border: 'none' }}
    >
      <StorybookImageMock />
      <div className="pt-s">
        <CardInformationSubcomponent className="mb-xxs">
          <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
            <div>23.01.2023</div>
            <div>10:30 min</div>
            <div className="d-flex align-items-center text-nowrap">
              <ThumbUp className="m-xxxs" size="16px" /> {likes}
            </div>
          </Implode>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua.
        </CardTitleSubcomponent>
      </div>
    </ContentCard>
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
