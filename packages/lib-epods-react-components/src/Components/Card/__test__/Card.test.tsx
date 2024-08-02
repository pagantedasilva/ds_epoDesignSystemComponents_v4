import React from 'react';
import { render, cleanup } from '@testing-library/react';

import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Card } from '../';
import { CardFooter } from '../view';
import { Badge } from '../../Badge';
import { Button } from '../../Button';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../../Utilities/utils/Theming';

describe('Card component', () => {
  const CardWithThemeDefault = wrappedWithTheme(<Card data-testid="epo-card" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<CardWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered without icon', () => {
    const { getByTestId } = render(<CardWithThemeDefault />);
    expect(getByTestId('epo-card')).toMatchSnapshot();
  });

  test('is rendered with icon', () => {
    const CardWithTheme = wrappedWithTheme(<Card data-testid="epo-card-icon" icon="home" />);

    const { container } = render(<CardWithTheme />);

    expect(container.querySelector('.icon-home')).toBeInTheDocument();
    expect(container.querySelector('.icon-house')).not.toBeInTheDocument();
  });

  const CustomCardTitle = (
    <div style={{ display: 'flex' }}>
      <div>Card title</div>
      <Badge className="ml-s" theme="grey">
        1
      </Badge>
    </div>
  );

  test('is rendered with react node body', () => {
    const CardWithTheme = wrappedWithTheme(
      <Card
        data-testid="epo-card-react-node"
        header={CustomCardTitle}
        icon={
          <div
            style={{
              width: '24px',
              height: '24px',
              backgroundColor: '#999',
              ...borderWidth('1px'),
              borderStyle: 'solid',
              ...borderColor('#222'),
              ...borderRadius('50%'),
              marginRight: '16px',
            }}
          ></div>
        }
      />
    );
    const { getByTestId } = render(<CardWithTheme />);
    expect(getByTestId('epo-card-react-node')).toMatchSnapshot();
  });

  test('is rendered with thumbnail', () => {
    const CardWithTheme = wrappedWithTheme(
      <Card data-testid="epo-card-thumbnail" header={CustomCardTitle}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore elitmagna aliqua ut labore et dolor eiusmod.
          </p>
          <img width="250px" className="ml-s" src="https://picsum.photos/130" alt="card-with-thumbnail" />
        </div>
        <CardFooter>
          <Button theme="secondary">
            <span
              style={{
                fontWeight: 600,
                fontFamily: 'var(--epods--font-base)',
                fontSize: 'var(--epods--font-size-link)',
              }}
            >
              Button
            </span>
          </Button>
        </CardFooter>
      </Card>
    );
    const { getByTestId } = render(<CardWithTheme />);
    expect(getByTestId('epo-card-thumbnail')).toMatchSnapshot();
  });

  test('hides the header', () => {
    const CardWithTheme = wrappedWithTheme(
      <Card
        data-testid="epo-card-react-node"
        hideHeader
        icon={
          <div
            style={{
              width: '24px',
              height: '24px',
              backgroundColor: '#999',
              ...borderWidth('1px'),
              borderStyle: 'solid',
              ...borderColor('#222'),
              ...borderRadius('50%'),
              marginRight: '16px',
            }}
          ></div>
        }
      />
    );
    const { getByTestId } = render(<CardWithTheme />);
    expect(getByTestId('epo-card-react-node')).toMatchSnapshot();
  });

  test('renders with ellipses', () => {
    const CardWithTheme = wrappedWithTheme(
      <Card
        data-testid="epo-card-react-node"
        header={CustomCardTitle}
        headerEllipsis
        icon={
          <div
            style={{
              width: '24px',
              height: '24px',
              backgroundColor: '#999',
              ...borderWidth('1px'),
              borderStyle: 'solid',
              ...borderColor('#222'),
              ...borderRadius('50%'),
              marginRight: '16px',
            }}
          ></div>
        }
      />
    );
    const { getByTestId } = render(<CardWithTheme />);
    expect(getByTestId('epo-card-react-node')).toMatchSnapshot();
  });
});
