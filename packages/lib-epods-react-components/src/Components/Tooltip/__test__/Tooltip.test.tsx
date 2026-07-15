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

  test.skip('should render stateless tooltip when hover on text', () => {
    render(<StatelessTooltipWithThemeDefault />);
    // screen.getByText('Click here').focus();
    fireEvent.focusIn(screen.getByText('Click here'));
    expect(mockSetOpen).toHaveBeenCalledTimes(1);
    // expect(screen.getByText('Tooltips display short messages')).toBeInTheDocument();
  });

  describe('accessibilityRelation', () => {
    test('defaults to aria-describedby (description mode)', () => {
      const DefaultTooltip = wrappedWithTheme(
        <Tooltip content="Help text" id="test-tooltip-desc">
          <button>Action</button>
        </Tooltip>
      );
      render(<DefaultTooltip />);
      const trigger = screen.getByText('Action');
      expect(trigger).not.toHaveAttribute('aria-labelledby');
    });

    test('applies aria-labelledby when accessibilityRelation is "label"', () => {
      const LabelTooltip = wrappedWithTheme(
        <Tooltip content="Save document" accessibilityRelation="label" id="test-tooltip-label">
          <button>
            <span aria-hidden="true">icon</span>
          </button>
        </Tooltip>
      );
      render(<LabelTooltip />);
      const trigger = screen.getByRole('button');
      expect(trigger).toHaveAttribute('aria-labelledby', 'test-tooltip-label');
    });
  });
});
