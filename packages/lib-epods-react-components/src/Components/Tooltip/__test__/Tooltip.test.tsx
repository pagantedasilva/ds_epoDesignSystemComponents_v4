import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Tooltip, StatelessTooltip } from '../';
import { Link } from '../../Link';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

const TooltipTest = () => {
  const spanRef = React.useRef<any>({ current: null });
  return (
    <>
      <Tooltip content="Tooltips display short messages" mountNode={spanRef.current || undefined}>
        <span>
          <Link tabIndex={0} href="#" target="_blank">
            Tooltip stateful example in links
          </Link>
        </span>
      </Tooltip>
      <small ref={spanRef} className="">
        (Mount node for the popover)
      </small>
    </>
  );
};

describe('Tooltip component', () => {
  const TooltipWithThemeDefault = wrappedWithTheme(
    <Tooltip content="Tooltips display short messages">
      <span>
        <Link tabIndex={0} href="#" target="_blank">
          Tooltip stateful example in links
        </Link>
      </span>
    </Tooltip>
  );

  afterEach(() => {
    jest.restoreAllMocks();
    cleanup();
  });
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<TooltipWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<TooltipWithThemeDefault />);

    expect(screen.getByText('Tooltip stateful example in links')).toBeInTheDocument();
  });

  test.skip('is rendered when the user hovers the link', () => {
    render(<TooltipWithThemeDefault />);

    screen.getByText('Tooltip stateful example in links').focus();
    expect(screen.getByText('Tooltips display short messages')).toBeInTheDocument();
  });

  const mockSetOpen = jest.fn();

  const StatelessTooltipWithThemeDefault = wrappedWithTheme(
    <StatelessTooltip
      content="Tooltips display short messages"
      isOpen={false}
      placement="right"
      onMouseEnter={() => mockSetOpen(true)}
      onMouseLeave={() => mockSetOpen(false)}
    >
      <span role="button" tabIndex={0}>
        Click here
      </span>
    </StatelessTooltip>
  );

  xtest('should render stateless tooltip when hover on text', () => {
    render(<StatelessTooltipWithThemeDefault />);
    // screen.getByText('Click here').focus();
    fireEvent.focusIn(screen.getByText('Click here'));
    expect(mockSetOpen).toHaveBeenCalledTimes(1);
    // expect(screen.getByText('Tooltips display short messages')).toBeInTheDocument();
  });
});
