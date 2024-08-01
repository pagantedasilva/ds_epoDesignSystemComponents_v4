import { cleanup, render } from '@testing-library/react';
import { toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { ContextFooter, ContextMenu, ContextMenuItem, LabelView, TagSubMenu } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

describe('ContextMenu component', () => {
  const initialTags = [
    { name: 'Tag 1', color: 'tomato' },
    { name: 'Tag 2', color: 'brown' },
    { name: 'Tag 3', color: 'teal' },
    { name: 'Tag 4', color: 'violet' },
    { name: 'Tag 5', color: 'red' },
    { name: 'Tag 6', color: 'gray' },
    { name: 'Tag 7', color: 'cornflowerblue' },
    { name: 'Tag 8', color: 'orange' },
    { name: 'Tag 9', color: 'purple' },
    { name: 'Tag 10', color: 'cadetblue' },
  ];
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const ContextWithTheme = wrappedWithTheme(
      <ContextMenu closeOnClick anchorPoint={{ x: 0, y: 0 }} visible>
        <ContextMenuItem>
          <PlaceholderComponent className="m-m w-auto">test text</PlaceholderComponent>
        </ContextMenuItem>
      </ContextMenu>
    );
    const { container } = render(<ContextWithTheme />);
    expect(container).toBeInTheDocument();
  });

  test('renders context footer', () => {
    const { container } = render(<ContextFooter />);
    expect(container).toBeInTheDocument();
  });

  test('renders LabelView', () => {
    const LabelViewWithTheme = wrappedWithTheme(<LabelView submenu />);
    const { container } = render(<LabelViewWithTheme />);
    expect(container).toBeInTheDocument();
  });

  test('renders TagSubMenu', () => {
    const TagSubMenuWithTheme = wrappedWithTheme(<TagSubMenu />);
    const { container } = render(<TagSubMenuWithTheme />);
    expect(container).toBeInTheDocument();
  });

  test('renders TagSubMenu  with isColorPickerVisible', () => {
    const TagSubMenuWithTheme = wrappedWithTheme(<TagSubMenu tags={initialTags} />);
    const { container } = render(<TagSubMenuWithTheme />);
    expect(container).toBeInTheDocument();
  });
});
