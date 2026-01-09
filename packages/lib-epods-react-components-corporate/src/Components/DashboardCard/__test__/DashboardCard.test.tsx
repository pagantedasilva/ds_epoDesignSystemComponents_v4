import { cleanup, render } from '@testing-library/react';
import React from 'react';

import { axe, toHaveNoViolations } from 'jest-axe';

import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import { DashboardCardCarousel } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Card, CardImage } from '../../Card';
import { CategoryLabel } from '../../CategoryLabel';

describe('DashboardCardCarousel component', () => {
  const mockLikes = [3, 5, 9];

  const testCard = (likes: number) => {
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

  const DashboardCardCarouselWithThemeDefault = wrappedWithTheme(
    <DashboardCardCarousel data-testid="epo-dashboardcard" key={JSON.stringify({ circular: true })} circular>
      {mockLikes.map((likes) => testCard(likes))}
    </DashboardCardCarousel>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test.skip('has no a11y errors', async () => {
    const { container } = render(<DashboardCardCarouselWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<DashboardCardCarouselWithThemeDefault />);
    expect(getByTestId('epo-dashboardcard')).toMatchSnapshot();
  });
});
