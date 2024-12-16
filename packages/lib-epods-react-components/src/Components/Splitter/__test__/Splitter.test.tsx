import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Splitter } from '../index';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Splitter component', () => {
  const HorizontalSplitterWithTheme = wrappedWithTheme(
    <Splitter data-testid="epo-splitter" style={{ width: '500px' }}>
      <div>Panel 1</div>
      <div>Panel 2</div>
    </Splitter>
  );
  const VerticalSplitterWithTheme = wrappedWithTheme(
    <Splitter data-testid="epo-splitter" layout="vertical" style={{ height: '500px' }}>
      <div>Panel 1</div>
      <div>Panel 2</div>
    </Splitter>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  it('renders correctly - horizontal', () => {
    render(<HorizontalSplitterWithTheme />);
    const splitter = screen.getByTestId('epo-splitter');

    expect(splitter).toBeInTheDocument();
    expect(splitter.querySelectorAll('.p-splitter-panel')).toHaveLength(2);
    expect(screen.getByText('Panel 1')).toBeInTheDocument();
    expect(screen.getByText('Panel 2')).toBeInTheDocument();
    expect(splitter).toHaveClass('p-splitter-horizontal');
  });

  it('renders correctly - vertical', () => {
    render(<VerticalSplitterWithTheme />);
    const splitter = screen.getByTestId('epo-splitter');

    expect(splitter).toBeInTheDocument();
    expect(splitter.querySelectorAll('.p-splitter-panel')).toHaveLength(2);
    expect(screen.getByText('Panel 1')).toBeInTheDocument();
    expect(screen.getByText('Panel 2')).toBeInTheDocument();
    expect(splitter).toHaveClass('p-splitter-vertical');
  });

  it('has no accessibility violations - horizontal', async () => {
    const { container } = render(<HorizontalSplitterWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no accessibility violations - vertical', async () => {
    const { container } = render(<VerticalSplitterWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('toggles the resizing class on resize event', () => {
    render(<HorizontalSplitterWithTheme />);
    const splitter = screen.getByTestId('epo-splitter');
    const gutter = splitter.querySelector('.p-splitter-gutter')!;

    fireEvent.mouseDown(gutter);
    expect(document.querySelector('.p-splitter-resizing')).toBeInTheDocument();

    fireEvent.mouseUp(gutter);
    expect(document.querySelector('.p-splitter-resizing')).not.toBeInTheDocument();
  });

  it('listens for gutter double click events', () => {
    const doubleClickHandlerMock = jest.fn();
    const SplitterDoubleClick = wrappedWithTheme(
      <Splitter onGutterDoubleClick={doubleClickHandlerMock} data-testid="epo-splitter">
        <div>Panel 1</div>
        <div>Panel 2</div>
      </Splitter>
    );
    render(<SplitterDoubleClick />);

    const splitter = screen.getByTestId('epo-splitter');
    const gutter = splitter.querySelector('.p-splitter-gutter')!;

    fireEvent.doubleClick(gutter);

    expect(doubleClickHandlerMock).toHaveBeenCalled();
  });
});
