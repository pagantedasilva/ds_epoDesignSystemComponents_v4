import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { DragAndDrop, DragAndDropProps } from '..';

describe('DragAndDrop grid list', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const DnDGrid = () => {
    return <DragAndDrop data-testid="epo-dnd" dndTemplate="Grid" itemCount={6} columns={3} />;
  };

  xtest('has no a11y errors', async () => {
    const DragNDropGrid = wrappedWithTheme(<DnDGrid />);
    const { container } = render(<DragNDropGrid />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const DragNDropGrid = wrappedWithTheme(<DnDGrid />);
    const { container } = render(<DragNDropGrid />);
    expect(container).toMatchSnapshot();
  });
});

describe('DragAndDrop Vertical list', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const DnDVertical = () => {
    return <DragAndDrop data-testid="epo-dnd" dndTemplate="Vertical" itemCount={10} />;
  };

  test('has no a11y errors', async () => {
    const DragAndDrop = wrappedWithTheme(<DnDVertical />);
    const { container } = render(<DragAndDrop />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const DragNDropVertical = wrappedWithTheme(<DnDVertical />);
    const { container } = render(<DragNDropVertical />);
    expect(container).toMatchSnapshot();
  });
});

describe('DragAndDrop Horizontal list', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const DnDHorizontal = () => {
    return <DragAndDrop data-testid="epo-dnd" dndTemplate="Horizontal" itemCount={10} />;
  };

  test('has no a11y errors', async () => {
    const DragAndDrop = wrappedWithTheme(<DnDHorizontal />);
    const { container } = render(<DragAndDrop />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const DragNDropHorizontal = wrappedWithTheme(<DnDHorizontal />);
    const { container } = render(<DragNDropHorizontal />);
    expect(container).toMatchSnapshot();
  });
});

describe('DragAndDrop MultipleVertical list', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const DnDMultipleVertical = () => {
    return <DragAndDrop data-testid="epo-dnd" dndTemplate="MultipleVertical" itemCount={10} />;
  };

  xtest('has no a11y errors', async () => {
    const DragAndDrop = wrappedWithTheme(<DnDMultipleVertical />);
    const { container } = render(<DragAndDrop />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const DragNDropMultipleVertical = wrappedWithTheme(<DnDMultipleVertical />);
    const { container } = render(<DragNDropMultipleVertical />);
    expect(container).toMatchSnapshot();
  });
});

//     fireEvent.drag(htmlEl);
//     fireEvent.dragEnd(htmlEl);
//     fireEvent.dragEnter(htmlEl);
//     fireEvent.dragExit(htmlEl);
//     fireEvent.dragLeave(htmlEl);
//     fireEvent.dragOver(htmlEl);
// Values found manually by doing
// `document.querySelector('.yscp_link').getBoundingClientRect()`
// in the dev console. Add 5 to them, because it's the top left corner
//const offset = { x: 213 + 5, y: 11 + 5 };
//console.log(offset);
