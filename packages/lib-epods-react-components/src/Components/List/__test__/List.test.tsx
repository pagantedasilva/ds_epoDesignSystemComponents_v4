import React from 'react';
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event'; 
import { axe, toHaveNoViolations } from 'jest-axe';

import { BasicItem, List, SplitItem, SubListItem } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { RenderBasicItemsList, RenderChildComponents } from '../overrides';
import { TItem } from '../types';
import { TETHER_PLACEMENT } from '../../Tooltip/types';

const FIRST_CHILD = [
  { label: 'You have to update the style' },
  { label: '..and then the overrides props' },
  { label: 'with a custom component' },
];

const items = [
  { label: 'Nested item One', subList: FIRST_CHILD },
  { label: 'Nested item Two' },
  { label: 'Nested item Three' },
  { label: 'Nested item Four' },
];

describe('List component', () => {
  const DPComponentDefault = wrappedWithTheme(
    <List
      onItemSelect={(item: any) => {
        console.log(`${item.item.label} selected`);
      }}
      items={items}
      styleListContainer={{
        width: '300px',
      }}
    />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with base icons', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.icon-navigate_next')).toBeInTheDocument();
  });

  const ListNoItems = wrappedWithTheme(
    <List
      onItemSelect={(item: any) => {
        console.log(`${item.item.label} selected`);
      }}
      items={[]}
      styleListContainer={{
        width: '300px',
      }}
    />
  );

  test('should render with no items', () => {
    render(<ListNoItems />);
    /*
		const warnSpy = jest.spyOn(console, 'warn');
		expect(warnSpy).toHaveBeenCalledWith("DS components - The list has items without ids. It is recommended to add id on each item.");
		*/
    expect(screen.getByText('No results')).toBeInTheDocument();
  });
});

describe('Item base component', () => {
  const DPComponentDefault = wrappedWithTheme(
    <BasicItem id="individual-item-01" label="Individual item 01" icon={'mode_edit'} disabled />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('#individual-item-01')).toBeInTheDocument();
  });

  test('is rendered with base icons', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
  });
});

/* 
describe('Item subitem component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SubListItem
			id="individual-item-03"
			label="Individual item 03"
			subListItemContent={"Hello"}
			subListItemPosition="rightTop"
			selected
			icon={"mode_edit"} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('#individual-item-03')).toBeInTheDocument();
	});

	test('is rendered with base icons', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
	});
});

describe('Item split component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitItem
			id="individual-item-02"
			label="Individual item 03"
			subItemContent={"Hello"}
			subItemPosition="rightTop"
			size="compact"
			icon={"mode_edit"} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('#individual-item-02')).toBeInTheDocument();
	});

	test('is rendered with base icons', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
	});
}); */

describe('Item base component', () => {
  const Icons = () => {
    const disabled = true;

    return (
      <List
        data-testid="epo-list"
        styleListContainer={{
          width: '300px',
          boxShadow: '0 0 0 transparent',
        }}
        onItemSelect={(item: any) => console.log('selected item', item)}
        items={[
          { label: 'Item One', icon: 'mode_edit' },
          { label: 'Item One', icon: 'delete', colorIcon: 'var(--epods--color-signal-error-text)' },
          { label: 'Item One', icon: 'mode_edit', colorIcon: undefined },
          {
            label: 'Item Two',
            icon: 'search',
            disabled: disabled,
            colorIcon: disabled ? 'var(--epods--color-text-disabled)' : undefined,
          },
          { label: 'Item Three', icon: false },
          { label: 'Item Four', icon: false },
        ]}
      />
    );
  };

  const ListWithIcons = wrappedWithTheme(<Icons />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<ListWithIcons />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with coloured icon', () => {
    const { container } = render(<ListWithIcons />);
    expect(container.querySelector('.icon-delete')).toHaveStyle('color:var(--epods--color-signal-error-text)');
  });
});

describe('List component props handling', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('uses default props when none are provided', () => {
    const DPComponentDefault = wrappedWithTheme(<List />);
    const { container } = render(<DPComponentDefault />);
    expect(screen.getByText('No results')).toBeInTheDocument();
    expect(container.querySelectorAll('li')).toHaveLength(1);
    const firstListItem = container.querySelector('li');
    if (firstListItem) {
      firstListItem.click();
    }
  });

  test('handles provided props correctly', () => {
    const mockOnItemSelect = jest.fn();
    const items = [{ label: 'Item 1' }, { label: 'Item 2' }];
    const styleListContainer = { width: '400px' };
    const DPComponentWithProps = wrappedWithTheme(
      <List
        items={items}
        onItemSelect={mockOnItemSelect}
        styleListContainer={styleListContainer}
      />
    );

    const { container } = render(<DPComponentWithProps />);
    expect(container.querySelectorAll('li')).toHaveLength(2);
    const firstListItem = container.querySelector('li');
    if (firstListItem) {
      firstListItem.click();
      expect(mockOnItemSelect).toHaveBeenCalledTimes(1);
    }
    const listContainer = container.querySelector('ul');
    expect(listContainer).toHaveStyle('width: 400px');
  });
});

describe('List overrides', () => {
  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('should warn when items without ids are provided', () => {
    const itemsWithoutIds = [
      { label: 'Item 1' },
      { label: 'Item 2' }
    ];
    render(<List items={itemsWithoutIds} />);
    expect(console.warn).toHaveBeenCalledWith(
      'DS components - The list has items without ids. It is recommended to add id on each item.'
    );
  });

  test('renders items with correct ids or empty ids', () => {
    const items = [
      { id: '1', label: 'Item 1' },
      { id: '', label: 'Item 2' },
      { label: 'Item 3' },
    ];
    const { container } = render(<List items={items} />);
    const itemDivs = container.querySelectorAll('div[id]');
    expect(itemDivs).toHaveLength(3);
    expect(itemDivs[0]).toHaveAttribute('id', '1');
    expect(itemDivs[1]).toHaveAttribute('id', '');
    expect(itemDivs[2]).toHaveAttribute('id', '');
  });

  it('renders item with separator correctly', () => {
    const items = [
      { id: '1', label: 'Item with separator', separator: true },
    ];
  
    const { container } = render(<List items={items} />);
    const separatorDiv = container.querySelector('[data-testid="list-overrides-separator"]');
    expect(separatorDiv).toBeInTheDocument();
    expect(separatorDiv).not.toHaveTextContent('Item without separator');
  });

  test('renders item without separator inside a Popover correctly', () => {
    const items= [
      { separator: true, label: 'Item with separator', id: '1' },
      { separator: false, label: 'Item without separator', id: '2', tooltip: 'Tooltip content' },
    ];
    
    const { container } = render(<List items={items} />);
    const popoverDiv = container.querySelector('div[data-epo="dropdown-button-item-list"]');
    expect(popoverDiv).toBeInTheDocument();
    expect(popoverDiv).toHaveTextContent('Item without separator');
  });

  test('renders tooltip content when item has a tooltip and is highlighted', () => {
  const items = [
    { label: 'Item with tooltip', id: '1', tooltip: 'Tooltip content' },
  ];

  const { container } = render(<List items={items} />);

  const listItem = container.querySelector('li') as HTMLLIElement; // Aserción de tipo  
  expect(listItem).toBeInTheDocument();
  expect(screen.queryByText('Tooltip content')).not.toBeInTheDocument();
  userEvent.hover(listItem);
  expect(screen.getByText('Tooltip content')).toBeInTheDocument();
  });

  test('does not render tooltip when item is not highlighted or has no tooltip', () => {
    const items = [
      { label: 'Item 1', id: '1', tooltip: null, isHighlighted: true },
      { label: 'Item 2', id: '2', tooltip: 'Tooltip for Item 2', isHighlighted: false },
    ];
    const { container } = render(<List items={items} />);
    const listItem1 = container.querySelector('li:nth-child(1)') as HTMLLIElement; // Item 1
    const listItem2 = container.querySelector('li:nth-child(2)') as HTMLLIElement; // Item 2
  
    expect(screen.queryByText('Tooltip for Item 2')).not.toBeInTheDocument();
    userEvent.hover(listItem1);
    expect(screen.queryByText('Tooltip content')).not.toBeInTheDocument(); // Item 1 sin tooltip
    userEvent.hover(listItem2);
    expect(screen.queryByText('Tooltip for Item 2')).not.toBeInTheDocument();
  });

  test('Label should have ellipsis styles when item.label is a string and noEllipsis is false', () => {
    const items = [{ label: 'Long Label That Should Be Ellipsed', id: '1', noEllipsis: false }];
    const DPComponent = wrappedWithTheme(<List items={items} />);
    const { container } = render(<DPComponent />);
    const itemDiv = container.querySelector('div[data-epo="dropdown-button-item-list"]') as HTMLElement;

    expect(itemDiv).toBeInTheDocument();
    const computedStyle = itemDiv.style;
    expect(computedStyle.textOverflow).toBe('ellipsis');
    expect(computedStyle.overflow).toBe('hidden');
    expect(computedStyle.whiteSpace).toBe('nowrap');
    expect(computedStyle.width).toBe('100%');
    expect(computedStyle.flexGrow).toBe('1');
  });

  test('Label should not have ellipsis styles when item.noEllipsis is true', () => {
    const items = [{ label: 'Item without ellipsis', id: '2', noEllipsis: true }];
    const DPComponent = wrappedWithTheme(<List items={items} />);
    const { container } = render(<DPComponent />);
    const itemDiv = container.querySelector('div[data-epo="dropdown-button-item-list"]') as HTMLElement;

    expect(itemDiv).toBeInTheDocument();
    const computedStyle = itemDiv.style;
    expect(computedStyle.textOverflow).toBe('');
    expect(computedStyle.overflow).toBe('');
    expect(computedStyle.whiteSpace).toBe('');
    expect(computedStyle.width).toBe('');
    expect(computedStyle.flexGrow).toBe('1');
  });

  test('Label should have flexGrow style only when item.label is not a string', () => {
    const items = [{ label: 123, id: '3', noEllipsis: false }];
    const DPComponent = wrappedWithTheme(<List items={items} />);
    const { container } = render(<DPComponent />);
    const itemDiv = container.querySelector('div[data-epo="dropdown-button-item-list"]') as HTMLElement;

    expect(itemDiv).toBeInTheDocument();
    const computedStyle = itemDiv.style;
    expect(computedStyle.textOverflow).toBe('');
    expect(computedStyle.overflow).toBe('');
    expect(computedStyle.whiteSpace).toBe('');
    expect(computedStyle.width).toBe('');
    expect(computedStyle.flexGrow).toBe('1');
  });

  test('should call onItemSelect when an item is selected', () => {
    const onItemSelectMock = jest.fn();
    const { getByText } = render(
      <RenderChildComponents
        onItemSelect={({ item }) => onItemSelectMock(item)} // Solo pasa el item
        close={() => {}}
        items={[{ id: '1', label: 'Item 1' }]}
        size="default"
      />
    );
    
    fireEvent.click(getByText('Item 1'));
    expect(onItemSelectMock).toHaveBeenCalledWith(
      expect.objectContaining({ label: 'Item 1' })
    );
  });

  test('should render items', () => {
    const items = [{ label: 'Item 1', id: '1' }, { label: 'Item 2', id: '2' }];
    const { getByText } = render(
      <RenderChildComponents
        onItemSelect={() => {}}
        items={items}
        size="default"
      />
    );
    expect(getByText('Item 1')).toBeInTheDocument();
    expect(getByText('Item 2')).toBeInTheDocument();
  });

  test('should render with correct size', () => {
    const onItemSelectMock = jest.fn();
    const { getByRole } = render(
      <RenderChildComponents
        size="compact"
        items={[{ id: '1', label: 'Item 1' }]}
        onItemSelect={onItemSelectMock}
      />
    );
    const listItem = getByRole('option');
    expect(listItem).toHaveAttribute('data-size', 'compact');
  });
  
  test('should call onCloseList when list closes', () => {
    const onCloseListMock = jest.fn();
    const { getByText } = render(
      <RenderChildComponents
        onItemSelect={() => {}}
        items={[{ label: 'Item 1', id: '1' }]}
        size="default"
        onCloseList={onCloseListMock}
      />
    );
    fireEvent.click(getByText('Item 1'));
    expect(onCloseListMock).toHaveBeenCalled();
  });

  test('should use custom item renderer', () => {
    const customItemMock = jest.fn((item) => <div>{item.label} - Customized</div>);
    const items = [{ label: 'Item 1', id: '1' }];
    const { getByText } = render(
      <RenderChildComponents
        onItemSelect={() => {}}
        items={items}
        size="default"
        customItem={customItemMock}
      />
    );
    expect(getByText('Item 1 - Customized')).toBeInTheDocument();
  });

  test('should call onCloseList and onItemSelect when an item is selected', () => {
    const onCloseListMock = jest.fn();
    const onItemSelectMock = jest.fn();
    const item = { id: '1', label: 'Item 1' };
  
    const { getByText } = render(
      <RenderChildComponents
        onItemSelect={onItemSelectMock}
        items={[item]}
        size="default"
        onCloseList={onCloseListMock}
      />
    );
    fireEvent.click(getByText('Item 1'));
    expect(onCloseListMock).toHaveBeenCalled();
    expect(onItemSelectMock).toHaveBeenCalledWith(expect.objectContaining({ 
      item, 
      event: expect.any(Object)
    })); 
  });

  test('should render RenderChildComponents when hovering over item with subList', () => {
    const item = {
      id: '1',
      label: 'Item 1',
      subList: [{ id: '2', label: 'Sub Item 1.0' }]
    };
  
    const { getByText } = render(
      <List
        onItemSelect={() => {}}
        items={[item]}
        size="default"
      />
    );
    fireEvent.mouseEnter(getByText('Item 1'));
    expect(getByText('Sub Item 1.0')).toBeInTheDocument();
  });

  test('should use default tabIndex of 0 when not provided', () => {
    const { getByRole } = render(
      <List
        items={[{ id: 1, label: 'Item 1' }]}
      />
    );
    const listbox = getByRole('listbox');
    expect(listbox).toHaveAttribute('tabindex', '0');
  });

  test('should use tabIndex customized when is provided', () => {
    const { getByRole } = render(
      <List
        tabIndex={11}
        items={[{ id: 1, label: 'Item 1' }]}
      />
    );
    const listbox = getByRole('listbox');
    expect(listbox).toHaveAttribute('tabindex', '11');
  });

  test('should use tabIndex customized when is provided', () => {
    const { getByRole } = render(
      <List
        tabIndex={11}
        items={[{ id: 1, label: 'Item 1' }]}
      />
    );
    const listbox = getByRole('listbox');
    expect(listbox).toHaveAttribute('tabindex', '11');
  });

  test('should render RenderBasicItemsList when multiselect is not provided', () => {
    const { queryByLabelText } = render(
      <List
        items={[{ id: 1, label: 'Item 1' }]}
      />
    );
    expect(queryByLabelText('List Checkbox label')).not.toBeInTheDocument();
  });

  test('should render RenderCheckboxItemsList when multiselect is true', () => {
    const { getByLabelText } = render(
      <List
        items={[{ id: 1, label: 'Item 1' }]}
        multiselect
      />
    );
    expect(getByLabelText('List Checkbox label')).toBeInTheDocument();
  });
});


