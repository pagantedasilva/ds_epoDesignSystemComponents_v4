import { cleanup, render } from '@testing-library/react';
import React from 'react';

import { axe, toHaveNoViolations } from 'jest-axe';

import { CardTitleSubcomponent } from 'src/Components/CardSubcomponents/Title';
import { ContentCard, ContentCardContent } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('ContentCard component', () => {
  const ContentCardWithThemeDefault = wrappedWithTheme(<ContentCard data-testid="epo-contentcard" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<ContentCardWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<ContentCardWithThemeDefault />);
    expect(getByTestId('epo-contentcard')).toMatchSnapshot();
  });

  test('artist version', () => {
    const CardInfoWithNode = wrappedWithTheme(
      <ContentCard data-testid="epo-contentcard-react-node">
        <ContentCardContent>
          <CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
        </ContentCardContent>
      </ContentCard>
    );
    const cardInfoWithNodeRender = render(<CardInfoWithNode />);
    expect(cardInfoWithNodeRender.getByTestId('epo-contentcard-react-node')).toMatchSnapshot();
    expect(cardInfoWithNodeRender.getByText(/Report on e-GCC meeting/i).textContent).toBe('Report on e-GCC meeting');
  });
});
