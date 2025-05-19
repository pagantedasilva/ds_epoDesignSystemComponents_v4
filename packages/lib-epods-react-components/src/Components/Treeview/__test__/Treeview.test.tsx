import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { useStyletron } from 'styletron-react';
import {
  flattenTree,
  Label,
  LabelActions,
  LabelArrow,
  LabelCheckBox,
  LabelContainer,
  LabelIcon,
  LinkLabel,
  TreeItem,
  TreeItemElement,
  TreeItemPhantom,
  TreeView,
} from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Badge } from '../../Badge';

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

describe('Treeview component', () => {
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

  test('TreeItem has correct style when size is not "default"', () => {
    const TreeViewWithThemeBasicProps = wrappedWithTheme(
      <TreeView
        data={data}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItem {...getNodeProps()} size='large'>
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
    const { getAllByRole } = render(<TreeViewWithThemeBasicProps />);
    const treeNode = getAllByRole('treeitem')[0].firstElementChild;
    expect(treeNode).toBeInTheDocument();
    expect(treeNode).toHaveStyle(`
      padding-top: var(--epods--treeview-large-item-padding-v);
      padding-bottom: var(--epods--treeview-large-item-padding-v);
      padding-right: var(--epods--treeview-large-item-padding-h);
      padding-left: var(--epods--treeview-large-item-padding-h);
    `);
  });

  test('TreeItemPhantom has correct style when size is "default"', () => {
    const TreeViewWithThemeBasicProps = wrappedWithTheme(
      <TreeView
        data={data}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItemPhantom aria-label="button" {...getNodeProps({ onclick: jest.fn() })} size='default'>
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
          </TreeItemPhantom>
        )}
      />
    );
    const { getAllByRole } = render(<TreeViewWithThemeBasicProps />);
    const treeNode = getAllByRole('treeitem')[0].querySelector(':scope > div');
    expect(treeNode).toBeInTheDocument();
    expect(treeNode).toHaveStyle(`
      padding-top: calc(var(--epods--treeview-item-padding-v) / 2);
      padding-bottom: calc(var(--epods--treeview-item-padding-v) / 2);
      padding-left: var(--epods--treeview-item-padding-h);
      opacity: 1;
    `);
  });

  test('TreeItemPhantom has correct style when size is not "default" and is disabled', () => {
    const TreeViewWithThemeBasicProps = wrappedWithTheme(
      <TreeView
        data={data}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItemPhantom aria-label="button" {...getNodeProps({ onclick: jest.fn() })} size='large' disabled>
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
          </TreeItemPhantom>
        )}
      />
    );
    const { getAllByRole } = render(<TreeViewWithThemeBasicProps />);
    const treeNode = getAllByRole('treeitem')[0].querySelector(':scope > div');
    expect(treeNode).toBeInTheDocument();
    expect(treeNode).toHaveStyle(`
      padding-top: calc(var(--epods--treeview-large-item-padding-v) / 2);
      padding-bottom: calc(var(--epods--treeview-large-item-padding-v) / 2);
      padding-left: var(--epods--treeview-large-item-padding-h);
      opacity: 0.5;
    `);
  });

  test('TreeItemElement has correct style', () => {
    const TreeViewWithThemeBasicProps = wrappedWithTheme(
      <TreeView
        data={data}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItemElement aria-label="button" {...getNodeProps({ onclick: jest.fn() })}>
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
          </TreeItemElement>
        )}
      />
    );
    const { getAllByRole } = render(<TreeViewWithThemeBasicProps />);
    const treeNode = getAllByRole('treeitem')[0].querySelector(':scope > div');
    expect(treeNode).toBeInTheDocument();
    expect(treeNode).toHaveStyle(`
      margin-right: var(--epods--space-inset-s);
    `);
  });

  test('LinkLabel has correct style and className provided', () => {
    const TreeViewWithThemeBasicProps = wrappedWithTheme(
      <TreeView
        data={data}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItemElement aria-label="button" {...getNodeProps({ onclick: jest.fn() })}>
            <LabelContainer>
              <LinkLabel className={'nice-className'} href={'#'}>
                Link name
              </LinkLabel>
            </LabelContainer>
          </TreeItemElement>
        )}
      />
    );
    const { container } = render(<TreeViewWithThemeBasicProps />);
    const linkLabel = container.querySelector('a[data-epo="treeview-label-label"]') as Element | Node | Document | Window;
    expect(linkLabel).toBeInTheDocument();
    expect(linkLabel).toHaveStyle(`
      flex-grow: 1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-family: var(--epods--font-base-semibold);
      font-size: var(--epods--font-size-p);
      line-height: var(--epods--line-height-p);
    `);
    expect(linkLabel).toHaveClass('nice-className');
  });

  test('LabelArrow runs the onClick event correctly', async () => {
    const mockOnClick = jest.fn();
    const TreeViewWithThemeBasicProps = wrappedWithTheme(
      <TreeView
        data={data}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItem {...getNodeProps()} size='large'>
            <LabelContainer>
              <LabelArrow isOpen={isExpanded} isBranch={isBranch} onClick={mockOnClick} />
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
    const { getAllByTitle } = render(<TreeViewWithThemeBasicProps />);
    const iconArrowRight = getAllByTitle('arrow_right')[0];
    expect(iconArrowRight).toBeInTheDocument();

    fireEvent.click(iconArrowRight);
    expect(mockOnClick).toHaveBeenCalled();
    expect(mockOnClick).toHaveBeenCalledWith(expect.objectContaining({ type: 'click' }));
  });

  test('LabelArrow runs the onClick event correctly with keyDown', async () => {
    const mockOnClick = jest.fn();
    const TreeViewWithThemeBasicProps = wrappedWithTheme(
      <TreeView
        data={data}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItem {...getNodeProps()} size='large'>
            <LabelContainer>
              <LabelArrow isOpen={isExpanded} isBranch={isBranch} onClick={mockOnClick} />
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
    const { getAllByTitle } = render(<TreeViewWithThemeBasicProps />);
    const iconArrowRight = getAllByTitle('arrow_right')[0];
    expect(iconArrowRight).toBeInTheDocument();

    fireEvent.keyDown(iconArrowRight, { key: 'Enter', code: 'Enter', keyCode: 13, charCode: 13 });
    expect(mockOnClick).toHaveBeenCalled();
    expect(mockOnClick).toHaveBeenCalledWith(expect.objectContaining({ type: 'keydown' }));
  });

  test('LabelArrow doesn`t render icon arrow if has compact identation and isBranch falsy', async () => {
    const TreeViewWithThemeBasicProps = wrappedWithTheme(
      <TreeView
        data={data}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItem {...getNodeProps()} size='large'>
            <LabelContainer>
              <LabelArrow isOpen={isExpanded} isBranch={false} identation='compact' />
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
    const { container } = render(<TreeViewWithThemeBasicProps />);
    const iconsArrowRight = container.querySelectorAll('i[title="arrow_right"]');
    expect(iconsArrowRight).toHaveLength(0);
  });

  test('is rendered with base icons', async () => {
    const onSelect = jest.fn();

    const TreeViewFlatComponent = wrappedWithTheme(
      <TreeView
        data={dataFlat}
        className="basic"
        aria-label="basic example tree"
        onSelect={onSelect}
        nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
          <TreeItem {...getNodeProps()} size='default'>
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
    const { container, getAllByRole } = render(<TreeViewFlatComponent />);
    const treeNode = getAllByRole('treeitem')[0].firstElementChild;
    expect(treeNode).toBeInTheDocument();
    expect(container.querySelector('.icon-keyboard_arrow_right')).toBeInTheDocument();
    await fireEvent.click(screen.getByText('Fruits'));
    expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();
    expect(treeNode).toHaveStyle(`
      padding-top: var(--epods--treeview-item-padding-v);
      padding-bottom: var(--epods--treeview-item-padding-v);
      padding-right: var(--epods--treeview-item-padding-h);
      padding-left: var(--epods--treeview-item-padding-h);
    `);
  });

  test('expands the content when users clicks on tree item', async () => {
    const TreeViewWithTheme = wrappedWithTheme(<TreeViewWithThemeBasic />);
    render(<TreeViewWithTheme />);

    expect(
      screen.getByText('Vegetables').parentElement?.children[0].classList.contains('icon-keyboard_arrow_right')
    ).toBeTruthy();
    expect(screen.queryByText('Beets')).not.toBeInTheDocument();
    expect(screen.queryByText('Carrots')).not.toBeInTheDocument();
    expect(screen.queryByText('Celery')).not.toBeInTheDocument();

    fireEvent.click(screen.getByText('Vegetables'));

    expect(
      screen.getByText('Vegetables').parentElement?.children[0].classList.contains('icon-keyboard_arrow_down')
    ).toBeTruthy();
    expect(screen.getByText('Beets')).toBeInTheDocument();
    expect(screen.getByText('Carrots')).toBeInTheDocument();
    expect(screen.getByText('Celery')).toBeInTheDocument();
  });

  test('should collapse branch when click on expanded tree item', async () => {
    const TreeViewWithTheme = wrappedWithTheme(<TreeViewWithThemeBasic />);
    render(<TreeViewWithTheme />);

    fireEvent.click(screen.getByText('Vegetables'));
    expect(
      screen.getByText('Vegetables').parentElement?.children[0].classList.contains('icon-keyboard_arrow_down')
    ).toBeTruthy();
    expect(screen.getByText('Beets')).toBeInTheDocument();
    expect(screen.getByText('Carrots')).toBeInTheDocument();
    expect(screen.getByText('Celery')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Vegetables'));
    expect(
      screen.getByText('Vegetables').parentElement?.children[0].classList.contains('icon-keyboard_arrow_right')
    ).toBeTruthy();
    expect(screen.queryByText('Beets')).not.toBeInTheDocument();
    expect(screen.queryByText('Carrots')).not.toBeInTheDocument();
    expect(screen.queryByText('Celery')).not.toBeInTheDocument();
  });
});

// ########################################################################################################### -- Treeview with checkboxes

describe('Treeview with checkboxes', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const TreeViewWithCheckboxes = wrappedWithTheme(
    <TreeView
      data-testid="treecheck"
      data={data}
      className="basic"
      aria-label="basic example tree"
      onSelect={onSelect}
      multiSelect
      togglableSelect
      propagateSelect
      propagateSelectUpwards
      nodeRenderer={({ element, getNodeProps, isExpanded, isBranch, isHalfSelected, isSelected }) => (
        <TreeItem {...getNodeProps()}>
          <LabelContainer showChevrons showCheckboxes>
            <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
            <LabelCheckBox variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'} />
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

  const TreeviewChecks = () => {
    const [text, setText] = React.useState('');
    const [selected, setSelected] = React.useState<any>(null);
    const [css] = useStyletron();
    const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
    return (
      <div style={{ background: 'var(--epods--color-bg-canvas)', height: '500px', display: 'flex' }}>
        <div
          style={{
            width: '350px',
            height: '100%',
            padding: '2px',
            margin: '-2px',
            background: 'var(--epods--color-bg)',
            boxShadow: '3px 0px 3px -3px gray',
            overflowX: 'hidden',
            overflowY: 'auto',
          }}
        >
          <TreeView
            data={data}
            aria-label="Checkbox tree"
            multiSelect
            propagateSelect
            propagateSelectUpwards
            defaultSelectedIds={[]}
            defaultDisabledIds={[]}
            onClick={() => { }}
            onFocus={() => { }}
            onSelect={() => { }}
            onExpand={({ isExpanded, element, ...rest }) => isExpanded && setText(element.name)}
            togglableSelect
            nodeRenderer={({
              element,
              isBranch,
              isExpanded,
              isSelected,
              isDisabled,
              isHalfSelected,
              getNodeProps,
              level,
              handleSelect,
              handleExpand,
              dispatch,
            }) => {
              return (
                <TreeItem {...getNodeProps({ onClick: handleExpand })} onFocus={() => setText(element.name)}>
                  <LabelContainer>
                    <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
                    <LabelCheckBox
                      onClick={(event: MouseEvent) => {
                        handleSelect(event);
                        event.stopPropagation();
                      }}
                      variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
                    />
                    <LabelIcon icon="home" />
                    <Label>{element.name}</Label>
                    <LabelActions>
                      100{' '}
                      <Badge className="ml-s" theme="green">
                        1
                      </Badge>
                    </LabelActions>
                  </LabelContainer>
                </TreeItem>
              );
            }}
          />
        </div>
      </div>
    );
  };

  test('should show half selected icon when not all child items are selected', () => {
    render(<TreeViewWithCheckboxes />);
    const fruitsTreeNode = screen.getByText('Fruits').parentElement;
    fireEvent.click(fruitsTreeNode as HTMLElement);
    fireEvent.click(screen.getByText('Berries'));
    expect(screen.getByTestId('treecheck').getElementsByClassName('icon-remove')[0]).toBeInTheDocument();
  });

  test('should select all child items when parent item is selected', () => {
    render(<TreeViewWithCheckboxes />);
    const fruitsBranch = screen.getByText('Fruits').parentElement?.parentElement as HTMLElement;
    const fruitsBranchCheck = fruitsBranch.querySelector('i.icon-check') as HTMLElement;

    fireEvent.click(fruitsBranch);
    const fruitsList = fruitsBranch.nextElementSibling as HTMLElement;

    fireEvent.click(fruitsBranchCheck);

    // All deselected
    expect(fruitsBranch).toHaveAttribute('data-selected', 'false');
    expect(fruitsBranchCheck).toHaveStyle('color: transparent');
    expect(fruitsBranchCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bluegrey-200)');

    expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(0);
    for (let leaf = 0; leaf < fruitsList.querySelectorAll('i.icon-check').length; leaf++) {
      const fruitCheck = fruitsList.querySelectorAll('i.icon-check')[leaf];
      expect(fruitCheck).toHaveStyle('color: transparent');
      expect(fruitCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bluegrey-200)');
    }

    fireEvent.click(fruitsBranchCheck);

    // All selected
    expect(fruitsBranch).toHaveAttribute('data-selected', 'true');
    expect(fruitsBranchCheck).toHaveStyle('color: var(--epods--color-text-inverted)');
    expect(fruitsBranchCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bg-primary)');

    expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(5);
    for (let leaf = 0; leaf < fruitsList.querySelectorAll('i.icon-check').length; leaf++) {
      const fruitCheck = fruitsList.querySelectorAll('i.icon-check')[leaf];
      expect(fruitCheck).toHaveStyle('color: var(--epods--color-text-inverted)');
      expect(fruitCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bg-primary)');
    }
  });

  test('should deselect all child items when parent item is deselected', () => {
    render(<TreeViewWithCheckboxes />);
    const fruitsBranch = screen.getByText('Fruits').parentElement?.parentElement as HTMLElement;
    const fruitsBranchCheck = fruitsBranch.querySelector('i.icon-check') as HTMLElement;

    fireEvent.click(fruitsBranch);
    const fruitsList = fruitsBranch.nextElementSibling as HTMLElement;

    // All selected
    expect(fruitsBranch).toHaveAttribute('data-selected', 'true');
    expect(fruitsBranchCheck).toHaveStyle('color: var(--epods--color-text-inverted)');
    expect(fruitsBranchCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bg-primary)');

    expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(5);
    for (let leaf = 0; leaf < fruitsList.querySelectorAll('i.icon-check').length; leaf++) {
      const fruitCheck = fruitsList.querySelectorAll('i.icon-check')[leaf];
      expect(fruitCheck).toHaveStyle('color: var(--epods--color-text-inverted)');
      expect(fruitCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bg-primary)');
    }

    fireEvent.click(fruitsBranchCheck);

    // All deselected
    expect(fruitsBranch).toHaveAttribute('data-selected', 'false');
    expect(fruitsBranchCheck).toHaveStyle('color: transparent');
    expect(fruitsBranchCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bluegrey-200)');

    expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(0);
    for (let leaf = 0; leaf < fruitsList.querySelectorAll('i.icon-check').length; leaf++) {
      const fruitCheck = fruitsList.querySelectorAll('i.icon-check')[leaf];
      expect(fruitCheck).toHaveStyle('color: transparent');
      expect(fruitCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bluegrey-200)');
    }
  });

  test('should select all items when pressed "ctrl+a" after expanding a branch', async () => {
    const TreeTest = wrappedWithTheme(<TreeviewChecks />);
    render(<TreeTest />);

    const fruitsBranch = screen.getByText('Fruits');
    // console.log(fruitsBranch.parentElement?.parentElement?.getAttribute("aria-expanded"));
    const fruitsList = fruitsBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;

    const drinksBranch = screen.getByText('Drinks');
    const drinkList = drinksBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;

    const vegBranch = screen.getByText('Vegetables');
    const vegList = vegBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;

    // expanding branches to later check children
    fireEvent.click(fruitsBranch);
    fireEvent.click(drinksBranch);
    fireEvent.click(vegBranch);

    userEvent.keyboard('{Control>}a{/Control}');

    await new Promise((r) => setTimeout(r, 100));

    const fruitsSelectedAfterKeys = fruitsList.querySelectorAll('[aria-selected="true"]').length;
    const drinksSelectedAfterKeys = drinkList.querySelectorAll('[aria-selected="true"]').length;
    const vegsSelectedAfterKeys = vegList.querySelectorAll('[aria-selected="true"]').length;

    expect(fruitsBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(fruitsSelectedAfterKeys).toBe(5);
    expect(drinksBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(drinksSelectedAfterKeys).toBe(4);
    expect(vegBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(vegsSelectedAfterKeys).toBe(5);
  });

  /* ctrl+shft+home select everything to 1st item
  ctrl+shft+end select everything to last item */

  test('should select Fruits branch when pressed "Shift + arrowUp" after expanding Drinks branch', async () => {
    render(<TreeviewChecks />);
    const fruitsBranch = screen.getByText('Fruits');
    const drinksBranch = screen.getByText('Drinks');
    const vegBranch = screen.getByText('Vegetables');

    fireEvent.click(drinksBranch);
    userEvent.keyboard('{Shift>}[ArrowUp]{/Shift}');

    await new Promise((r) => setTimeout(r, 100));

    expect(fruitsBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'true'
    );

    // const drinkList = drinksBranch.nextElementSibling as HTMLElement;
    // const drinkSelected = drinkList.querySelectorAll('[aria-selected="true"]').length;
    // console.log(drinksBranch.parentElement?.parentElement?.parentElement?.outerHTML);
    // console.log('Selected drinks: '+drinkSelected);
    expect(drinksBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'false'
    );

    expect(vegBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'false'
    );
  });

  {
    /* test('should do nothing when pressed "Shift + arrowUp" after expanding first branch', () => {
    render(<TreeviewChecks />);
    const fruitsBranch = screen.getByText('Fruits');
  	
    fireEvent.click(fruitsBranch); // expand
    fireEvent.click(fruitsBranch); // colapse
    userEvent.keyboard('{Shift>}[ArrowUp]{/Shift}');
  	
    const fruitsList = fruitsBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    const fruitsSelectedAfterKeys = fruitsList.querySelectorAll('[aria-selected="true"]');

    expect(fruitsBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute('aria-selected', 'false');
    expect(fruitsSelectedAfterKeys.length).toBe(0);
  });

   »»» NOT CODE COVERED
	
  TypeError: Cannot read property 'children' of undefined
  packages\lib-epods-react-components\src\Components\Treeview\TreeView\utils.tsx
    }
    while (expandedIds.has(node.id) && isBranchNode(data, node.id)) {
      node = data[node.children[node.children.length - 1]];
    }
    return node.id;
    }; */
  }

  test('should select Apple Juice leaf when pressed "Shift + arrowDown" after expanding Drinks branch', async () => {
    const { container } = render(<TreeviewChecks />);
    const fruitsBranch = screen.getByText('Fruits');
    const drinksBranch = screen.getByText('Drinks');
    const vegBranch = screen.getByText('Vegetables');

    /* const selected1 = container.querySelector('[aria-selected="true"]') as HTMLElement;
    if (selected1 != null) { console.log(selected1.outerHTML); } */

    fireEvent.click(drinksBranch);
    userEvent.keyboard('{Shift>}[ArrowDown]{/Shift}');

    await new Promise((r) => setTimeout(r, 100));

    // expanding branches to later check children
    fireEvent.click(fruitsBranch);
    fireEvent.click(vegBranch);

    const fruitsList = fruitsBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    const drinkList = drinksBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    const vegList = vegBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    const fruitsSelectedAfterKeys = fruitsList.querySelectorAll('[aria-selected="true"]');
    const drinksSelectedAfterKeys = drinkList.querySelectorAll('[aria-selected="true"]');
    const vegsSelectedAfterKeys = vegList.querySelectorAll('[aria-selected="true"]');

    /* const selected2 = container.querySelector('[aria-selected="true"]') as HTMLElement;
    if (selected2 != null) { console.log(selected2.outerHTML); } */

    expect(fruitsBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'false'
    );
    expect(fruitsSelectedAfterKeys.length).toBe(0);

    expect(drinksBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'false'
    );
    expect(drinksSelectedAfterKeys.length).toBe(1);
    // console.log(drinksSelectedAfterKeys[0].outerHTML);
    expect(drinksSelectedAfterKeys[0]).toHaveAttribute('data-elementname', 'Apple Juice');

    expect(vegBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'false'
    );
    expect(vegsSelectedAfterKeys.length).toBe(0);
  });

  test('should select Drinks branch when pressed "Shift + arrowDown" after expanding and collapsing Fruits branch', async () => {
    render(<TreeviewChecks />);
    const fruitsBranch = screen.getByText('Fruits');
    const drinksBranch = screen.getByText('Drinks');
    const vegBranch = screen.getByText('Vegetables');

    fireEvent.click(fruitsBranch); //expand
    fireEvent.click(fruitsBranch); // colapse
    userEvent.keyboard('{Shift>}[ArrowDown]{/Shift}');

    await new Promise((r) => setTimeout(r, 100));

    // expanding branches to later check children
    fireEvent.click(drinksBranch);
    fireEvent.click(vegBranch);

    const fruitList = fruitsBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    const drinkList = drinksBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    const vegList = vegBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    const fruitsSelectedAfterKeys = fruitList.querySelectorAll('[aria-selected="true"]');
    const drinksSelectedAfterKeys = drinkList.querySelectorAll('[aria-selected="true"]');
    const vegsSelectedAfterKeys = vegList.querySelectorAll('[aria-selected="true"]');

    expect(fruitsBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'false'
    );
    expect(fruitsSelectedAfterKeys.length).toBe(0);

    expect(drinksBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(drinksSelectedAfterKeys.length).toBe(4);
    // console.log(drinksSelectedAfterKeys[0].outerHTML);

    expect(vegBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'false'
    );
    expect(vegsSelectedAfterKeys.length).toBe(0);
  });

  {
    /* test('should do nothing when pressed "Shift + arrowDown" after expanding and collapsing last branch', () => {
    render(<TreeviewChecks />);
    const vegBranch = screen.getByText('Vegetables');
  	
    fireEvent.click(vegBranch); // expand
    fireEvent.click(vegBranch); // colapse
    userEvent.keyboard('{Shift>}[ArrowDown]{/Shift}');
  	
    const vegList = vegBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    const vegsSelectedAfterKeys = vegList.querySelectorAll('[aria-selected="true"]');

    expect(vegBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute('aria-selected', 'false');
    expect(vegsSelectedAfterKeys.length).toBe(0);
  }); 

   »»» NOT CODE COVERED

    TypeError: Cannot read property 'children' of undefined
    packages\lib-epods-react-components\src\Components\Treeview\TreeView\utils.tsx
  82 |         }
  83 |         while (expandedIds.has(node.id) && isBranchNode(data, node.id)) {
  84 |                 node = data[node.children[node.children.length - 1]];
     |                                                                      ^
  85 |         }
  86 |         return node.id;
  87 | };
	
  */
  }

  test('should focus Avocados leaf when pressed ArrowDown after expanding Fruits branch', async () => {
    const { container } = render(<TreeviewChecks />);
    const fruitsBranch = screen.getByText('Fruits');

    fireEvent.click(fruitsBranch);
    userEvent.keyboard('[ArrowDown]');

    await new Promise((r) => setTimeout(r, 100));

    const focusedItems = container.querySelectorAll('div[class*="focused"]'); // find item with class containing focused

    expect(focusedItems.length).toBe(1);
    expect(focusedItems[0].textContent).toContain('Avocados');
  });

  test('should focus Drinks branch when pressed ArrowDown after expanding and collapsing Fruits branch', async () => {
    const { container } = render(<TreeviewChecks />);
    const fruitsBranch = screen.getByText('Fruits');

    fireEvent.click(fruitsBranch); //expand
    fireEvent.click(fruitsBranch); //collapse
    userEvent.keyboard('[ArrowDown]');

    await new Promise((r) => setTimeout(r, 100));

    const focusedItems = container.querySelectorAll('div[class*="focused"]');

    expect(focusedItems.length).toBe(1);
    expect(focusedItems[0].textContent).toContain('Drinks');
  });

  test('should keep focus on Vegetables branch when pressed ArrowDown and branch is collapsed', () => {
    const { container } = render(<TreeviewChecks />);
    const vegBranch = screen.getByText('Vegetables');

    fireEvent.click(vegBranch); //expand
    fireEvent.click(vegBranch); //collapse
    userEvent.keyboard('[ArrowDown]');

    const focusedItems = container.querySelectorAll('div[class*="focused"]');
    expect(focusedItems.length).toBe(1);
    expect(focusedItems[0].textContent).toContain('Vegetables');
  });

  xtest('should focus leaf item when pressing ArrowRight after expanding branch', () => {
    const { container } = render(<TreeviewChecks />);
    const fruitsText = screen.getByText('Fruits');
    const fruitsBranch = fruitsText.parentElement?.parentElement?.parentElement as HTMLElement;

    fireEvent.click(fruitsText);

    // console.log('------------------- Before Keys',fruitsBranch.outerHTML);
    /* const focusedItemsBefore = fruitsBranch.querySelectorAll('div[class*="focused"]');
    console.log('# focused items: '+focusedItemsBefore.length)
    for (let i = 0; i < focusedItemsBefore.length; i++) {
      const item = focusedItemsBefore[i] as HTMLElement;
      console.log(item.outerHTML);
    } */
    // expect(focusedItemsBefore[0].textContent).toContain('Fruits');

    userEvent.keyboard('ArrowRight');
    // console.log('------------------- After Keys',fruitsBranch.outerHTML);

    const focusedItemsAfter = fruitsBranch.querySelectorAll('div[class*="focused"]');
    /* console.log('# focused items: '+focusedItemsAfter.length)
    for (let i = 0; i < focusedItemsAfter.length; i++) {
      const item = focusedItemsAfter[i] as HTMLElement;
      console.log(item.outerHTML);
    } */
    expect(focusedItemsAfter.length).toBe(1);
    // expect(focusedItemsAfter[0].textContent).toContain('Avocados'); // but is Oranges instead!
  });

  test('should expand branch when pressed ArrowRight after expanding and collapsing branch', async () => {
    render(<TreeViewWithCheckboxes />);
    // const vegsBranch = screen.getByText('Vegetables');
    const vegsBranch = screen.getByText('Vegetables').parentElement?.parentElement as HTMLElement;

    expect(screen.queryByText('Beets')).not.toBeInTheDocument();
    expect(screen.queryByText('Carrots')).not.toBeInTheDocument();
    expect(screen.queryByText('Celery')).not.toBeInTheDocument();

    fireEvent.click(vegsBranch); // expand
    fireEvent.click(vegsBranch); // collapse
    userEvent.keyboard('[ArrowRight]');

    await new Promise((r) => setTimeout(r, 100));

    expect(screen.queryByText('Beets')).toBeInTheDocument();
    expect(screen.queryByText('Carrots')).toBeInTheDocument();
    expect(screen.queryByText('Celery')).toBeInTheDocument();
  });

  /*
  userEvent.keyboard('[ArrowLeft]');
  userEvent.keyboard('[ArrowUp]');
  userEvent.keyboard('{Enter}');  OR  userEvent.keyboard(' ');  OR  userEvent.keyboard('{Spacebar}'); »»»» do the same
  when pressed any letter, it finds the next item that starts with that letter. Ex. expand fruits to see Avocados, bananas, berries, etc, expand Drinks to see apple juie, chocolate, cofee, etc. When pressed letter 'a', it will focus apple juice*/

  test('should expand all branches when focus on any branch, after press asterisk * key', async () => {
    render(<TreeViewWithCheckboxes />);

    fireEvent.click(screen.getByText('Drinks'));

    //Fruits
    expect(screen.queryByText('Avocados')).not.toBeInTheDocument();
    expect(screen.queryByText('Bananas')).not.toBeInTheDocument();
    expect(screen.queryByText('Pears')).not.toBeInTheDocument();
    // Vegetables
    expect(screen.queryByText('Beets')).not.toBeInTheDocument();
    expect(screen.queryByText('Carrots')).not.toBeInTheDocument();
    expect(screen.queryByText('Celery')).not.toBeInTheDocument();

    userEvent.keyboard('*');

    await new Promise((r) => setTimeout(r, 100));

    expect(screen.queryByText('Avocados')).toBeInTheDocument();
    expect(screen.queryByText('Bananas')).toBeInTheDocument();
    expect(screen.queryByText('Pears')).toBeInTheDocument();
    expect(screen.queryByText('Beets')).toBeInTheDocument();
    expect(screen.queryByText('Carrots')).toBeInTheDocument();
    expect(screen.queryByText('Celery')).toBeInTheDocument();
  });

  test('should focus 1st branch when focus on another branch, after press Home key', async () => {
    const { container } = render(<TreeViewWithCheckboxes />);

    fireEvent.click(screen.getByText('Drinks'));

    const focusedItems = container.querySelectorAll('div[class*="focused"]');
    expect(focusedItems.length).toBe(1);
    expect(focusedItems[0].textContent).toContain('Drinks');

    userEvent.keyboard('[Home]');

    await new Promise((r) => setTimeout(r, 100));

    const focusedItemsAfter = container.querySelectorAll('div[class*="focused"]');
    expect(focusedItemsAfter.length).toBe(1);
    expect(focusedItemsAfter[0].textContent).toContain('Fruits');
  });

  test('should focus last branch when focus on another branch, after press End key', async () => {
    const { container } = render(<TreeViewWithCheckboxes />);

    fireEvent.click(screen.getByText('Drinks'));

    const focusedItems = container.querySelectorAll('div[class*="focused"]');
    expect(focusedItems.length).toBe(1);
    expect(focusedItems[0].textContent).toContain('Drinks');

    userEvent.keyboard('[End]');

    await new Promise((r) => setTimeout(r, 100));

    const focusedItemsAfter = container.querySelectorAll('div[class*="focused"]');
    expect(focusedItemsAfter.length).toBe(1);
    expect(focusedItemsAfter[0].textContent).toContain('Vegetables');
  });

  // disable button
  /* xtest('has the functionality of disabling the item tree', async () => {
    const TreeViewWithTheme = wrappedWithTheme(<Directories />);
    render(<TreeViewWithTheme />);

    fireEvent.click(screen.getByText('Fruits'));
    fireEvent.click(screen.getByText('Bananas'));

    expect(screen.getAllByText('Bananas').length).toEqual(2);
    fireEvent.click(screen.getAllByText('Disable')[2]);

    expect(screen.getByText('Enable')).toBeInTheDocument();
  }); */
});

// ######################################################################################## -- Treeview with checkboxes and Disabled items

describe('Treeview with checkboxes and Disabled items', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const TreeviewChecksWithDisabled = () => {
    const [text, setText] = React.useState('');
    const [selected, setSelected] = React.useState<any>(null);
    const [css] = useStyletron();
    const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
    return (
      <div style={{ background: 'var(--epods--color-bg-canvas)', height: '500px', display: 'flex' }}>
        <div
          style={{
            width: '350px',
            height: '100%',
            padding: '2px',
            margin: '-2px',
            background: 'var(--epods--color-bg)',
            boxShadow: '3px 0px 3px -3px gray',
            overflowX: 'hidden',
            overflowY: 'auto',
          }}
        >
          <TreeView
            data={data}
            aria-label="Checkbox tree"
            multiSelect
            propagateSelect
            propagateSelectUpwards
            defaultSelectedIds={[15]}
            defaultDisabledIds={[2, 11, 15]}
            onClick={() => { }}
            onFocus={() => { }}
            onSelect={() => { }}
            onExpand={({ isExpanded, element, ...rest }) => isExpanded && setText(element.name)}
            togglableSelect
            nodeRenderer={({
              element,
              isBranch,
              isExpanded,
              isSelected,
              isDisabled,
              isHalfSelected,
              getNodeProps,
              level,
              handleSelect,
              handleExpand,
              dispatch,
            }) => {
              return (
                <TreeItem {...getNodeProps({ onClick: handleExpand })} onFocus={() => setText(element.name)}>
                  <LabelContainer>
                    <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
                    <LabelCheckBox
                      onClick={(event: MouseEvent) => {
                        handleSelect(event);
                        event.stopPropagation();
                      }}
                      variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
                    />
                    <LabelIcon icon="home" />
                    <Label>{element.name}</Label>
                    <LabelActions>
                      100{' '}
                      <Badge className="ml-s" theme="green">
                        1
                      </Badge>
                    </LabelActions>
                  </LabelContainer>
                </TreeItem>
              );
            }}
          />
        </div>
      </div>
    );
  };
  const TreeviewChecksWithDisabledThemed = wrappedWithTheme(<TreeviewChecksWithDisabled />);

  test('should not be able to select disabled Tea branch and Avocados leaf', () => {
    // Fruits > Avocados; & Drinks > Tea > *;
    render(<TreeviewChecksWithDisabledThemed />);

    const fruitsBranch = screen.getByText('Fruits').parentElement?.parentElement as HTMLElement;
    // expanding to get the children
    fireEvent.click(fruitsBranch);
    const fruitsList = fruitsBranch.nextElementSibling as HTMLElement;
    expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(0); // when we expand the branch, items should not be selected

    const fruitLeafsCheck = fruitsList.querySelectorAll('i.icon-check');
    /* for (let index = 0; index < fruitLeafsCheck.length; index++) {
      const leafCheck = fruitLeafsCheck[index]as HTMLElement;
      console.log(index);
      console.log(leafCheck.outerHTML);
    } */
    fireEvent.click(fruitLeafsCheck[4]); //Pears
    fireEvent.click(fruitLeafsCheck[0]); //Avocados

    expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(1);
    expect(fruitsList.querySelectorAll('[aria-selected="true"]')[0].textContent).not.toContain('Avocados');
    expect(fruitsList.querySelectorAll('[aria-selected="true"]')[0].textContent).toContain('Pears');

    const drinksBranch = screen.getByText('Drinks').parentElement?.parentElement as HTMLElement;
    // expanding to get the children
    fireEvent.click(drinksBranch);
    const drinkList = drinksBranch.nextElementSibling as HTMLElement;
    expect(drinkList.querySelectorAll('[aria-selected="true"]').length).toBe(0); // when we expand the branch, items should not be selected

    const drinkLeafsCheck = drinkList.querySelectorAll('i.icon-check');
    /* for (let index = 0; index < drinkLeafsCheck.length; index++) {
      const leafCheck = drinkLeafsCheck[index]as HTMLElement;
      console.log(index);
      console.log(leafCheck.outerHTML);
    } */
    fireEvent.click(drinkLeafsCheck[2]); //Coffee
    fireEvent.click(drinkLeafsCheck[3]); //Tea

    expect(drinkList.querySelectorAll('[aria-selected="true"]').length).toBe(1);
    expect(drinkList.querySelectorAll('[aria-selected="true"]')[0].textContent).not.toContain('Tea');
    expect(drinkList.querySelectorAll('[aria-selected="true"]')[0].textContent).toContain('Coffee');
  });

  test('should not be able to deselect pre-defined selected and disabled leaf', () => {
    // Drinks > Tea > Matcha data-elementid="15"
    render(<TreeviewChecksWithDisabledThemed />);

    // ---------- open drink branch
    const drinksBranch = screen.getByText('Drinks').parentElement?.parentElement as HTMLElement;
    // expanding to get the children
    fireEvent.click(drinksBranch);
    const drinkList = drinksBranch.nextElementSibling as HTMLElement;
    expect(drinkList.querySelectorAll('li[class*="selected"]').length).toBe(0); // when we expand the branch, items should not be selected

    // ---------- open tea leaf-branch
    const teaBranch = screen.getByText('Tea').parentElement?.parentElement as HTMLElement;
    fireEvent.click(teaBranch);

    const teaList = teaBranch.nextElementSibling as HTMLElement;
    // console.log(teaList.outerHTML);
    expect(teaList.querySelectorAll('li[class*="selected"]').length).toBe(1); // because I defined Matcha as Selected AND Disabled

    const teaLeafsCheck = teaList.querySelectorAll('i.icon-check');
    fireEvent.click(teaLeafsCheck[0]); //Black Tea
    fireEvent.click(teaLeafsCheck[3]); //Matcha

    const teasSelected = teaList.querySelectorAll('li[class*="selected"]');
    expect(teasSelected.length).toBe(2);
    expect(teasSelected[0].textContent).not.toContain('Green');
    expect(teasSelected[1].textContent).not.toContain('Green');
    expect(teasSelected[0].textContent).toContain('Black');
    expect(teasSelected[1].textContent).toContain('Matcha');
  });

  test('should not select disabled leafs when parent item is selected', async () => {
    render(<TreeviewChecksWithDisabledThemed />);
    const fruitsBranch = screen.getByText('Fruits').parentElement?.parentElement as HTMLElement;
    const fruitsBranchCheck = fruitsBranch.querySelector('i.icon-check') as HTMLElement;

    fireEvent.click(fruitsBranch);
    const fruitsList = fruitsBranch.nextElementSibling as HTMLElement;

    fireEvent.click(fruitsBranchCheck);

    await new Promise((r) => setTimeout(r, 100));

    // All selected
    expect(fruitsBranch).toHaveAttribute('data-selected', 'true');
    expect(fruitsBranchCheck).toHaveStyle('color: var(--epods--color-text-inverted)');
    expect(fruitsBranchCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bg-primary)');

    expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(4);

    // disabled leaf
    const fruitDisabled = fruitsList.querySelector('[aria-disabled="true"]') as HTMLElement;
    // console.log(fruitDisabled.outerHTML);
    // console.log(window.getComputedStyle(fruitDisabled));
    expect(fruitDisabled).toHaveStyle('opacity: 0.5');
    expect(fruitDisabled.querySelector('i.icon-check')).toHaveStyle('color: transparent');
    expect(fruitDisabled.querySelector('i.icon-check')?.parentElement).toHaveStyle(
      'background-color: var(--epods--color-bluegrey-200)'
    );
  });

  test('should not select disabled items when pressed "ctrl+a" after expanding a branch', async () => {
    render(<TreeviewChecksWithDisabledThemed />);

    const fruitsBranch = screen.getByText('Fruits');
    const fruitsList = fruitsBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;

    const drinksBranch = screen.getByText('Drinks');
    const drinkList = drinksBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;

    const vegBranch = screen.getByText('Vegetables');
    const vegList = vegBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;

    // expanding branches to later check children
    fireEvent.click(fruitsBranch);
    fireEvent.click(drinksBranch);
    fireEvent.click(vegBranch);

    userEvent.keyboard('{Control>}a{/Control}');

    await new Promise((r) => setTimeout(r, 100));

    const fruitsSelectedAfterKeys = fruitsList.querySelectorAll('[aria-selected="true"]').length;
    const drinksSelectedAfterKeys = drinkList.querySelectorAll('[aria-selected="true"]').length;
    const vegsSelectedAfterKeys = vegList.querySelectorAll('[aria-selected="true"]').length;

    expect(fruitsBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(fruitsSelectedAfterKeys).toBe(4);
    // disabled leaf
    const fruitDisabled = fruitsList.querySelector('[aria-disabled="true"]') as HTMLElement;
    // console.log(fruitDisabled.outerHTML);
    // console.log(window.getComputedStyle(fruitDisabled));
    expect(fruitDisabled).toHaveStyle('opacity: 0.5');
    expect(fruitDisabled.querySelector('i.icon-check')).toHaveStyle('color: transparent');
    expect(fruitDisabled.querySelector('i.icon-check')?.parentElement).toHaveStyle(
      'background-color: var(--epods--color-bluegrey-200)'
    );

    expect(drinksBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(drinksSelectedAfterKeys).toBe(3);
    // disabled branch-leaf
    const drinkDisabled = drinkList.querySelector('[data-disabled="true"]') as HTMLElement;
    // console.log(drinkDisabled.outerHTML);
    expect(drinkDisabled).toHaveStyle('opacity: 0.5');
    expect(drinkDisabled.querySelector('i.icon-check')).toHaveStyle('color: transparent');
    expect(drinkDisabled.querySelector('i.icon-check')?.parentElement).toHaveStyle(
      'background-color: var(--epods--color-bluegrey-200)'
    );

    expect(vegBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(vegsSelectedAfterKeys).toBe(5);
  });

  test('should not select disabled Avocados leaf when pressed "Shift + arrowDown" after expanding Fruits branch', () => {
    render(<TreeviewChecksWithDisabledThemed />);

    const fruitsBranch = screen.getByText('Fruits');

    fireEvent.click(fruitsBranch);
    userEvent.keyboard('{Shift>}[ArrowDown]{/Shift}');

    const fruitsList = fruitsBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    const fruitsSelectedAfterKeys = fruitsList.querySelectorAll('[aria-selected="true"]');

    expect(fruitsBranch.parentElement?.parentElement?.parentElement as HTMLElement).toHaveAttribute(
      'aria-selected',
      'false'
    );
    expect(fruitsSelectedAfterKeys.length).toBe(0);
    // console.log(fruitsList.querySelector('div[data-elementname="Avocados"]')?.outerHTML)
    const fruitDisabled = fruitsList.querySelector('[aria-disabled="true"]') as HTMLElement;
    // console.log(fruitDisabled.outerHTML);
    // console.log(window.getComputedStyle(fruitDisabled));
    expect(fruitDisabled).toHaveAttribute('data-elementname', 'Avocados');
    expect(fruitDisabled).toHaveStyle('opacity: 0.5');
    expect(fruitDisabled.querySelector('i.icon-check')).toHaveStyle('color: transparent');
    expect(fruitDisabled.querySelector('i.icon-check')?.parentElement).toHaveStyle(
      'background-color: var(--epods--color-bluegrey-200)'
    );
  });
});
