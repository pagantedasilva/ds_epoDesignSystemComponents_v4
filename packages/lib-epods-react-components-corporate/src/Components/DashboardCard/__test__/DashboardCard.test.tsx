import { cleanup, render } from '@testing-library/react';
import React from 'react';

import { axe, toHaveNoViolations } from 'jest-axe';

import { ThumbUp } from '@epo/epods-react-components/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Implode } from '@epo/epods-react-components/src/Components/Implode';
import { CardInformationSubcomponent } from 'src/Components/CardSubcomponents/Information';
import { CardTitleSubcomponent } from 'src/Components/CardSubcomponents/Title';
import { ContentCard } from 'src/Components/ContentCard';
import { DashboardCardCarousel } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('DashboardCardCarousel component', () => {
  const mockLikes = [3, 5, 9];

  const testCard = (likes: number) => {
    return (
      <ContentCard
        key={`storybook-dashboard-card-${likes}`}
        style={{ '--epods--contentcard-root-width': 'none', border: 'none' }}
      >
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
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </CardTitleSubcomponent>
        </div>
      </ContentCard>
    );
  };

  const DashboardCardCarouselWithThemeDefault = wrappedWithTheme(
    <DashboardCardCarousel data-testid="epo-dashboardcard" key={JSON.stringify({ infiniteLoop: true })} infiniteLoop>
      {mockLikes.map((likes) => testCard(likes))}
    </DashboardCardCarousel>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DashboardCardCarouselWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<DashboardCardCarouselWithThemeDefault />);
    expect(getByTestId('epo-dashboardcard')).toMatchSnapshot();
  });
});
