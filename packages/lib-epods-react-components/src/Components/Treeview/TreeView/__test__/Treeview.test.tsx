import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { TreeView } from '../';
import { flattenTree, Label, LabelActions, LabelArrow, LabelContainer, TreeItem } from '../../';
import { wrappedWithTheme } from '../../../../Utilities/test/test-utils';
import { Badge } from '../../../Badge';
// import { Basic as BasicTreeview } from '../../storybook/ThemeAndLayout.basic.docs.stories';
// import { Directories as DirectoryTreeView } from '../../storybook/ThemeAndLayout.directory.docs.stories';

describe('Treeview component', () => {
  const folder = {
    name: '',
    children: [
      {
        name: 'Fruits',
        extra: 'extra',
        children: [
          { name: 'Avocados', id: 'Avocados' },
          { name: 'Bananas' },
          { name: 'Berries' },
          { name: 'Oranges' },
          { name: 'Pears' },
        ],
      },
      {
        name: 'Drinks',
        children: [
          { name: 'Apple Juice' },
          { name: 'Chocolate' },
          { name: 'Coffee' },
          {
            name: 'Tea',
            children: [{ name: 'Black Tea' }, { name: 'Green Tea' }, { name: 'Red Tea' }, { name: 'Matcha' }],
          },
        ],
      },
      {
        name: 'Vegetables',
        children: [{ name: 'Beets' }, { name: 'Carrots' }, { name: 'Celery' }, { name: 'Lettuce' }, { name: 'Onions' }],
      },
    ],
  };

  const singleFolder = {
    name: '',
    children: [
      {
        name: 'Fruits',
        extra: 'extra',
        children: [
          { name: 'Avocados', id: 'Avocados' },
          { name: 'Bananas' },
          { name: 'Berries' },
          { name: 'Oranges' },
          { name: 'Pears' },
        ],
      },
    ],
  };
  const data = flattenTree(folder);
  const dataFlat = flattenTree(singleFolder);

  const onSelect = jest.fn();
  const TreeViewWithThemeBasic = wrappedWithTheme(
    <TreeView
      data={data}
      className="basic"
      aria-label="basic example tree"
      onSelect={onSelect}
      nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
        <TreeItem {...getNodeProps()}>
          <LabelContainer>
            <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
            <Label>{element.name}</Label>
            <LabelActions>
              100{' '}
              <Badge className="ml-s" theme="green">
                1
              </Badge>
            </LabelActions>
          </LabelContainer>
        </TreeItem>
      )}
    />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<TreeViewWithThemeBasic />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered in basic mode', () => {
    render(<TreeViewWithThemeBasic />);

    expect(screen.getByText('Vegetables')).toBeInTheDocument();
    expect(screen.getByText('Drinks')).toBeInTheDocument();
    expect(screen.getByText('Fruits')).toBeInTheDocument();
    expect(screen.getAllByText('100')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Vegetables').length).toEqual(1);
  });

  // test('expands the content when users clicks on tree item', async () => {
  // 	const TreeViewWithTheme = wrappedWithTheme(<BasicTreeview />);
  // 	render(<TreeViewWithTheme />);

  // 	await fireEvent.click(screen.getByText('Vegetables'));
  // 	expect(screen.getAllByText('Vegetables').length).toEqual(2);
  // });

  // test('has the functionality of disabling the item tree', async () => {
  // 	const TreeViewWithTheme = wrappedWithTheme(<DirectoryTreeView />);
  // 	render(<TreeViewWithTheme />);

  // 	await fireEvent.click(screen.getByText('Fruits'));
  // 	await fireEvent.click(screen.getByText('Bananas'));

  // 	expect(screen.getAllByText('Bananas').length).toEqual(2);
  // 	await fireEvent.click(screen.getAllByText('Disable')[2]);

  // 	expect(screen.getByText('Enable')).toBeInTheDocument();
  // });

  // test('expands the content when users clicks on tree item', async () => {
  // 	const TreeViewWithTheme = wrappedWithTheme(<BasicTreeview />);
  // 	render(<TreeViewWithTheme />);

  // 	await fireEvent.click(screen.getByText('Vegetables'));
  // 	expect(screen.getAllByText('Vegetables').length).toEqual(2);
  // });

  test('is rendered with base icons', async () => {
    const onSelect = jest.fn();

    const TreeViewFlatComponent = wrappedWithTheme(
      <TreeView
        data={dataFlat}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItem {...getNodeProps()}>
            <LabelContainer>
              <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
              <Label>{element.name}</Label>
              <LabelActions>
                100{' '}
                <Badge className="ml-s" theme="green">
                  1
                </Badge>
              </LabelActions>
            </LabelContainer>
          </TreeItem>
        )}
      />
    );
    const { container } = render(<TreeViewFlatComponent />);
    expect(container.querySelector('.icon-keyboard_arrow_right')).toBeInTheDocument();
    await fireEvent.click(screen.getByText('Fruits'));
    expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();
  });
});
