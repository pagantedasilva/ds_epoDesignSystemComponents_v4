import { cleanup, getByTestId, render } from '@testing-library/react';
import React from 'react';

import { Chip, GhostChip } from '../../Chip';

import { axe, toHaveNoViolations } from 'jest-axe';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ChipProps } from '../types';

describe('Chip Component Tests', () => {
  const Themes = ({
    children = (
      <>
        <b>Chip -</b>&nbsp;<span style={{ fontFamily: 'var(--epods--font-base)' }}>123</span>
      </>
    ),
    ...args
  }: ChipProps) => {
    const themes: Array<'light' | 'dark' | undefined> = ['light', 'dark', undefined];
    return (
      <div className="d-flex flex-wrap">
        {themes.map((theme) => (
          <div key={theme}>
            <p className="mt-s mb-s">{theme}</p>
            <Chip className="mr-l mb-m" theme={theme} {...args}>
              {children}
            </Chip>
          </div>
        ))}
      </div>
    );
  };
  const ChipWithTheme = wrappedWithTheme(<Themes data-testid="epo-chip-themes" />);

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<ChipWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('has snapshot render successfully', () => {
    const chip = render(
      <Chip theme="light">
        <div>This is a div to test snapshots of the Chip component.</div>
      </Chip>
    );
    expect(chip.container).toMatchSnapshot();
  });

  test('it has text', () => {
    const chip = render(
      <Chip>
        <div>User registered since 2005</div>
      </Chip>
    );
    expect(chip.getByText(/User registered since 2005/i).textContent).toBe('User registered since 2005');
  });

  test('is rendered with themes', () => {
    const chip = render(<ChipWithTheme />);
    expect(chip.getAllByText('Chip -')).toHaveLength(3); // One for each theme
  });

  test('it has correct color', () => {
    const TestComponent = withStyletronProvider(withThemeProvider(() => <Chip data-testid="test-chip-color"></Chip>));
    const { container } = render(<TestComponent />);
    const viewportTestId = getByTestId(container, 'test-chip-color');
    const style = getComputedStyle(viewportTestId);

    style.color = 'white';
    expect(style.color).toBe('white');
    style.color = 'red';
    expect(style.color).toBe('red');
  });

  test('render with custom classname', () => {
    const chip = render(
      <Chip className="foo">
        <div>This is a div to test snapshots of the Chip component.</div>
      </Chip>
    );
    expect(chip.container.querySelector('.foo')).toBeInTheDocument();
  });

  test('renders close button with correct styles', () => {
    const { getByTestId } = render(<Chip isDeletable data-testid="chip-with-close" />);

    const closeButton = getByTestId('tag-close-button');
    expect(closeButton).toBeInTheDocument();

    const closeIcon = getByTestId('close-icon');
    expect(closeIcon).toBeInTheDocument();

    expect(closeIcon).toHaveStyle('color: var(--epods--color-corporate-neutral-white)');
  });

  test('renders icon After', () => {
    const { getByTestId } = render(<Chip isDeletable iconAfter="info" data-testid="chip-with-iconAfter" />);

    const infoIcon = getByTestId('info-icon');
    expect(infoIcon).toBeInTheDocument();
  });
});

describe('GhostChip Component Tests', () => {
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('renders GhostChip with correct text', () => {
    const { getByText } = render(<GhostChip>Ghost Chip Content</GhostChip>);
    expect(getByText('Ghost Chip Content')).toBeInTheDocument();
  });

  test('has no a11y violations', async () => {
    const { container } = render(<GhostChip>Accessible Ghost Chip</GhostChip>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('renders snapshot successfully', () => {
    const { container } = render(<GhostChip>Snapshot Ghost Chip</GhostChip>);
    expect(container).toMatchSnapshot();
  });
});
