import React from 'react';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { MIcon } from '../';
import { AlternativeText } from '../storybook/A11y.AltText.docs.stories';
import { Tooltip } from '../../../Components/Tooltip';

describe('Icon component', () => {
  const IconWithThemeDefault = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" aria-hidden="true" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<IconWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered ', () => {
    const { getByTestId } = render(<IconWithThemeDefault />);
    expect(getByTestId('epo-icon')).toBeInTheDocument();
  });

  test('is rendered with alternative text', () => {
    const IconWithTheme = wrappedWithTheme(
      <AlternativeText data-testid="epo-icon-alternative" icon="apps" aria-label="Global menu" />
    );
    const { getByTestId } = render(<IconWithTheme />);
    const iconTestId = getByTestId('epo-icon-alternative');

    expect(getByTestId('epo-icon-alternative')).toBeInTheDocument();
    expect(iconTestId).toHaveAttribute('aria-label', 'Global menu');
    expect(iconTestId).toHaveAttribute('title', 'Global menu');
  });

  test('is rendered with tooltip', () => {
    const IconTooltipWithTheme = wrappedWithTheme(
      <Tooltip content="Hello :)" placement="bottom">
        <MIcon role="button" tabIndex={0} icon="warning" data-testid="epo-icon-tooltip"></MIcon>
      </Tooltip>
    );
    const { getByTestId, container } = render(<IconTooltipWithTheme />);

    expect(getByTestId('epo-icon-tooltip')).toBeInTheDocument();

    const element = container.querySelector('span');
    if (element) {
      element.focus();
      fireEvent.focus(screen.getByRole('button').getElementsByClassName('icon-warning')[0]);
      expect(screen.getByText('Hello :)')).toBeDefined();
    }
  });

  test('is rendered with correct color "validated"', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" color='validated' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
      color: var(--epods--color-signal-success-icon);
    `);
  });

  test('is rendered with correct color "error"', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" color='error' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
      color: var(--epods--color-signal-error-icon);
    `);
  });

  test('is rendered with correct color "warning"', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" color='warning' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
      color: var(--epods--color-signal-warning-icon);
    `);
  });

  test('is rendered with correct color "information"', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" color='information' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
        color: var(--epods--color-signal-info-icon);
    `);
  });

  test('is rendered with correct size "x-small"', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" size='x-small' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
      width: var(--epods--icon-x-small);
      height: var(--epods--icon-x-small);
    `);
  });

  test('is rendered with correct size "small"', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" size='small' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
      width: var(--epods--icon-small);
      height: var(--epods--icon-small);
    `);
  });

  test('is rendered with correct size "medium"', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" size='medium' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
      width: var(--epods--icon-medium);
      height: var(--epods--icon-medium);
    `);
  });

  test('is rendered with correct size "large"', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" size='large' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
      width: var(--epods--icon-large);
      height: var(--epods--icon-large);
    `);
  });

  test('is rendered with correct size "x-large"', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" size='x-large' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
      width: var(--epods--icon-x-large);
      height: var(--epods--icon-x-large);
    `);
  });

  test('is rendered with custom size provided', () => {
    const IconWithThemeProp = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" size='11px' />);
    const { getByTestId } = render(<IconWithThemeProp />);
    const iconTestId = getByTestId('epo-icon');
    expect(iconTestId).toBeInTheDocument();
    expect(iconTestId).toHaveStyle(`
      width: 11px;
      height: 11px;
    `);
  });
});
