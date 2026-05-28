import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Card, CardImage } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Card component', () => {
  const CardWithThemeDefault = wrappedWithTheme(<Card data-testid="epo-card" />);

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<CardWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<CardWithThemeDefault />);
    expect(getByTestId('epo-card')).toMatchSnapshot();
  });

  test('is rendered with children', () => {
    const CardWithTheme = wrappedWithTheme(
      <Card data-testid="epo-card-with-body">
        <p>Card body</p>
      </Card>
    );
    const { getByTestId } = render(<CardWithTheme />);
    expect(getByTestId('epo-card-with-body')).toMatchSnapshot();
  });

  test('is rendered with border none and no shadow', () => {
    const CardWithTheme = wrappedWithTheme(
      <Card data-testid="epo-card-hero-shell" border="none" shadow={false} background="transparent" noPadding>
        <span>Hero shell</span>
      </Card>
    );
    const { getByTestId } = render(<CardWithTheme />);
    expect(getByTestId('epo-card-hero-shell')).toMatchSnapshot();
  });

  test('CardImage is rendered with url', () => {
    const CardWithTheme = wrappedWithTheme(
      <Card data-testid="epo-card-image-wrap">
        <CardImage url="https://picsum.photos/600/300" data-testid="epo-card-image">
          <div className="pt-m">Overlay</div>
        </CardImage>
      </Card>
    );
    const { getByTestId } = render(<CardWithTheme />);
    expect(getByTestId('epo-card-image-wrap')).toMatchSnapshot();
  });
});
