import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Splitter, SplitterPanel } from '../index';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Splitter component', () => {
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  const testCases = [
    { layout: 'horizontal', className: 'p-splitter-horizontal', style: { width: '500px' }, layoutName: 'horizontal' },
    { layout: 'vertical', className: 'p-splitter-vertical', style: { height: '500px' }, layoutName: 'vertical' },
  ];

  testCases.forEach(({ layout, className, style, layoutName }) => {
    const SplitterWithTheme = wrappedWithTheme(
      <Splitter data-testid="epo-splitter" layout={layout as any} style={style}>
        <SplitterPanel>
          <div>Panel 1</div>
        </SplitterPanel>
        <SplitterPanel>
          <div>Panel 2</div>
        </SplitterPanel>
      </Splitter>
    );

    it(`renders two panels in a ${layoutName} layout and applies the ${className} class`, () => {
      render(<SplitterWithTheme />);
      const splitter = screen.getByTestId('epo-splitter');

      expect(splitter).toBeInTheDocument();
      expect(splitter.querySelectorAll('.p-splitter-panel')).toHaveLength(2);
      expect(screen.getAllByText(/Panel \d/)).toHaveLength(2);
      expect(splitter).toHaveClass(className);
    });

    it(`has no accessibility violations - ${layoutName}`, async () => {
      const { container } = render(<SplitterWithTheme />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  it('toggles the resizing class on resize event', () => {
    const HorizontalSplitterWithTheme = wrappedWithTheme(
      <Splitter data-testid="epo-splitter" style={{ width: '500px' }}>
        <SplitterPanel>
          <div>Panel 1</div>
        </SplitterPanel>
        <SplitterPanel>
          <div>Panel 2</div>
        </SplitterPanel>
      </Splitter>
    );
    render(<HorizontalSplitterWithTheme />);
    const splitter = screen.getByTestId('epo-splitter');
    const gutter = splitter.querySelector('.p-splitter-gutter')!;

    fireEvent.mouseDown(gutter);
    expect(splitter).toHaveClass('p-splitter-resizing');

    fireEvent.mouseUp(gutter);
    expect(splitter).not.toHaveClass('p-splitter-resizing');
  });

  it('listens for gutter double click events', () => {
    const doubleClickHandlerMock = jest.fn();
    const SplitterDoubleClick = wrappedWithTheme(
      <Splitter onGutterDoubleClick={doubleClickHandlerMock} data-testid="epo-splitter">
        <SplitterPanel>
          <div>Panel 1</div>
        </SplitterPanel>
        <SplitterPanel>
          <div>Panel 2</div>
        </SplitterPanel>
      </Splitter>
    );
    render(<SplitterDoubleClick />);

    const splitter = screen.getByTestId('epo-splitter');
    const gutter = splitter.querySelector('.p-splitter-gutter')!;

    fireEvent.doubleClick(gutter);

    expect(doubleClickHandlerMock).toHaveBeenCalled();
  });

  it('listens for custom keyboard presses', () => {
    const onKeyDownHandlerMock = jest.fn();
    const SplitterOnKeyDown = wrappedWithTheme(
      <Splitter pt={{ gutter: { onKeyDown: onKeyDownHandlerMock } }} data-testid="epo-splitter">
        <SplitterPanel>
          <div>Panel 1</div>
        </SplitterPanel>
        <SplitterPanel>
          <div>Panel 2</div>
        </SplitterPanel>
      </Splitter>
    );

    render(<SplitterOnKeyDown />);

    const splitter = screen.getByTestId('epo-splitter');
    const gutter = splitter.querySelector('.p-splitter-gutter')!;

    fireEvent.focus(gutter);

    fireEvent.keyDown(gutter, {
      key: 'Space',
    });

    expect(onKeyDownHandlerMock).toHaveBeenCalled();
  });

  it('sets the size for the splitter panel', () => {
    const SplitterWithSizes = wrappedWithTheme(
      <Splitter>
        <SplitterPanel size={20}>Panel 1</SplitterPanel>
        <SplitterPanel size={80}>Panel 2</SplitterPanel>
      </Splitter>
    );

    render(<SplitterWithSizes />);

    const firstPanel = screen.getByText('Panel 1');
    const secondPanel = screen.getByText('Panel 2');

    expect(firstPanel).toHaveStyle({ 'flex-basis': 'calc(20% - 4px)' });
    expect(secondPanel).toHaveStyle({ 'flex-basis': 'calc(80% - 4px)' });
  });
});
