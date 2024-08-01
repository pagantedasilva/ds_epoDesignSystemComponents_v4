import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Panel } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Panel component', () => {
  const PanelWithThemeDefault = wrappedWithTheme(
    <Panel data-testid="epo-panel" title="Panel header">
      Panel body text
    </Panel>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<PanelWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<PanelWithThemeDefault />);
    expect(screen.getByText('Panel header')).toBeInTheDocument();
  });

  test('is opened', async () => {
    const PanelWithTheme = wrappedWithTheme(
      <Panel data-testid="epo-panel" title="Panel header" expanded>
        Panel body text
      </Panel>
    );
    render(<PanelWithTheme />);
    expect(screen.getByTestId('epo-panel')).toContainHTML('aria-expanded="true"');
    expect(screen.getByText('Panel body text')).toBeInTheDocument();
  });

  test('is closed when clicked on the panel', async () => {
    const onClose = jest.fn();

    const PanelWithTheme = wrappedWithTheme(
      <Panel data-testid="epo-panel" title="Panel header" expanded onChange={onClose}>
        Panel body text
      </Panel>
    );
    const { container } = render(<PanelWithTheme />);
    expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Panel header'));
    expect(onClose).toHaveBeenCalled();
  });

  test('is rendered with base icons', async () => {
    const { container } = render(<PanelWithThemeDefault />);
    expect(container.querySelector('.icon-keyboard_arrow_right')).toBeInTheDocument();
  });
});
