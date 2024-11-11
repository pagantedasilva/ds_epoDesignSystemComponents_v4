import React from 'react';
import { render, cleanup, fireEvent, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Item } from '../index';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { useSelectHandler } from '../components/Utils';

describe('Item component', () => {

    const baseProps = {
        tabIndex: 0,
        name: "itemList",
        "aria-label": "Real label ItemList",
        "data-testid": "epo-item-list",
        key: '0.01',
        label: 'Item 001',
        className: 'foo'
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    afterEach(() => {
        jest.restoreAllMocks();
        cleanup();
    });

    expect.extend(toHaveNoViolations);

    test('has no a11y errors', async () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" />
        );

        const { container } = render(<ItemWithThemeDefault />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });

    test('renders ChildItem when id is provided and isParent is falsy or not provided', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" />
        );
        const { getByTestId } = render(<ItemWithThemeDefault />);
        expect(getByTestId('item-list-child-item')).toBeInTheDocument();
    });

    test('renders ParentItem when id is provided and isParent is true', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" isParent mainButtonProps={{ onkeydown: () => { } }} />
        );
        const { getByTestId } = render(<ItemWithThemeDefault />);
        expect(getByTestId('item-list-parent-item')).toBeInTheDocument();
    });

    test('renders GroupItem when id is not provided', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item  {...baseProps} />
        );
        const { getByTestId } = render(<ItemWithThemeDefault />);
        expect(getByTestId('item-list-group-item')).toBeInTheDocument();
    });

    test('is disabled button if Item when disabled is true, in ChildItem', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" disabled />
        );

        const { getByRole } = render(<ItemWithThemeDefault />);
        const buttonElement = getByRole('button', { name: /Item 001/i });
        expect(buttonElement).toBeDisabled();
    });

    test('show icon when is provided, in ChildItem', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" icon='apps' />
        );

        const { getByRole, container } = render(<ItemWithThemeDefault />);
        const buttonElement = getByRole('button', { name: /Item 001/i });
        expect(buttonElement).toBeInTheDocument();
        let iconElement = container.querySelector('i');
        expect(iconElement).toBeInTheDocument();
    });

    test('renders with a separator when addSeparator is true, in ChildItem', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" addSeparator />
        );
        const { getByRole } = render(<ItemWithThemeDefault />);
        expect(getByRole('separator')).toBeInTheDocument();
    });

    test('should open the popover when the arrow icon is clicked and close when click outside, in ChildItem', async () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id='11.1' subitems={<>sub item test</>} />
        );

        const { getByLabelText, queryByText, getByText } = render(<ItemWithThemeDefault />);

        const item = getByText('Item 001');
        expect(item).toBeInTheDocument();

        const openButton = getByLabelText('Open submenu');
        expect(openButton).toBeInTheDocument();

        expect(queryByText('sub item test')).not.toBeVisible();

        fireEvent.click(openButton);
        await waitFor(() => expect(getByText('sub item test')).toBeVisible());

        fireEvent.click(document.body);
        await waitFor(() => expect(queryByText('sub item test')).not.toBeVisible());
    });

    test('onClick and onKeyDown executes in ChildItem', () => {
        const mockOnClick = jest.fn();
        const mockOnKeyDown = jest.fn();

        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" mainButtonProps={{
                onClick: mockOnClick,
                onKeyDown: mockOnKeyDown,
                'data-kb-key': 1,
            }}
            />
        );
        const { getByRole } = render(<ItemWithThemeDefault />);

        const buttonElement = getByRole('button', { name: /Item 001/i });
        expect(buttonElement).toBeInTheDocument();

        fireEvent.click(buttonElement);
        expect(mockOnClick).toHaveBeenCalled();

        fireEvent.keyDown(buttonElement, { key: 'Enter', code: 'Enter' });
        expect(mockOnKeyDown).toHaveBeenCalled();
    });

    test('should show action icon on focus and hide it on blur when showActionsOnFocus is true, in ChildItem', () => {
        const mockOnClick = jest.fn();

        const ItemWithThemeDefault = wrappedWithTheme(
            <Item
                {...baseProps}
                id="0.01"
                showActionsOnFocus={true}
                actions={[
                    {
                        icon: 'apps',
                        onClick: mockOnClick,
                        'aria-label': 'Apps action',
                    }
                ]}
            />
        );

        const { getByRole, container } = render(<ItemWithThemeDefault />);

        const buttonElement = getByRole('button', { name: /Item 001/i });
        let iconElement = container.querySelector('i');
        expect(iconElement).not.toBeInTheDocument();

        fireEvent.focus(buttonElement);
        iconElement = container.querySelector('i');
        expect(iconElement).toBeInTheDocument();

        fireEvent.blur(buttonElement);
        iconElement = container.querySelector('i');
        expect(iconElement).not.toBeInTheDocument();
    });

    test('should show action icon on mouse enter and hide it on mouse leave when showActionsOnHover is true, in ChildItem', () => {
        const mockOnClick = jest.fn();

        const ItemWithThemeDefault = wrappedWithTheme(
            <Item
                {...baseProps}
                id="0.01"
                showActionsOnHover={true}
                actions={[
                    {
                        icon: 'apps',
                        onClick: mockOnClick,
                        'aria-label': 'Apps action',
                    }
                ]}
            />
        );

        const { getByRole, container } = render(<ItemWithThemeDefault />);
        const buttonElement = getByRole('button', { name: /Item 001/i });

        let iconElement = container.querySelector('i');
        expect(iconElement).not.toBeInTheDocument();

        fireEvent.mouseEnter(buttonElement);
        iconElement = container.querySelector('i');
        expect(iconElement).toBeInTheDocument();

        fireEvent.mouseLeave(buttonElement);
        iconElement = container.querySelector('i');
        expect(iconElement).not.toBeInTheDocument();
    });

    test('is disabled button if Item when disabled is true, in ParentItem', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" disabled isParent mainButtonProps={{ onkeydown: () => { } }} />
        );

        const { getByRole } = render(<ItemWithThemeDefault />);
        const buttonElement = getByRole('button', { name: /Item 001/i });
        expect(buttonElement).toBeDisabled();
    });

    test('renders with a separator when addSeparator is true, in ParentItem', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" addSeparator isParent mainButtonProps={{ onkeydown: () => { } }} />
        );
        const { getByRole } = render(<ItemWithThemeDefault />);
        expect(getByRole('separator')).toBeInTheDocument();
    });

    test('should open and close popover on button click and outside click, in ParentItem', async () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" subitems={<div>SubItem Content</div>} isParent mainButtonProps={{ onkeydown: () => { } }} />
        );
        const { getByRole, queryByText, getByText } = render(<ItemWithThemeDefault />);
        const buttonElement = getByRole('button', { name: /Item 001/i });

        expect(queryByText('SubItem Content')).not.toBeVisible();

        fireEvent.click(buttonElement);
        await waitFor(() => expect(getByText('SubItem Content')).toBeVisible());

        fireEvent.click(document.body);
        await waitFor(() => expect(queryByText('SubItem Content')).not.toBeVisible());
    });

    test('onClick and onKeyDown executes in ParentItem', async () => {
        const mockOnClick = jest.fn();
        const mockOnKeyDown = jest.fn();

        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" subitems={<div>SubItem Content</div>} isParent mainButtonProps={{
                onClick: mockOnClick,
                onKeyDown: mockOnKeyDown,
                'data-kb-key': 1,
            }}
            />
        );
        const { getByRole, getByText, queryByText } = render(<ItemWithThemeDefault />);

        const buttonElement = getByRole('button', { name: /Item 001/i });
        expect(buttonElement).toBeInTheDocument();

        fireEvent.keyDown(buttonElement, { key: 'Enter', code: 'Enter' });
        expect(mockOnKeyDown).toHaveBeenCalled();

        fireEvent.keyDown(buttonElement, { key: 'ArrowRight', code: 'ArrowRight', keyCode: 39 });
        expect(mockOnKeyDown).toHaveBeenCalled();
        await waitFor(() => expect(getByText('SubItem Content')).toBeVisible());

        fireEvent.click(document.body);
        await waitFor(() => expect(queryByText('SubItem Content')).not.toBeVisible());
    });

    test('is disabled button if Item when disabled is true, in GroupItem', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} disabled />
        );

        const { getByRole } = render(<ItemWithThemeDefault />);
        const buttonElement = getByRole('button', { name: /Item 001/i });
        expect(buttonElement).toBeDisabled();
    });

    test('show icon when is provided, in GroupItem', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} icon='apps' iconSize='26px' />
        );

        const { getByRole, container } = render(<ItemWithThemeDefault />);
        const buttonElement = getByRole('button', { name: /Item 001/i });
        expect(buttonElement).toBeInTheDocument();
        let iconElement = container.querySelector('i');
        expect(iconElement).toBeInTheDocument();
    });

    test('renders with a separator when addSeparator is true, in GroupItem', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} addSeparator />
        );
        const { getByRole } = render(<ItemWithThemeDefault />);
        expect(getByRole('separator')).toBeInTheDocument();
    });

    test('onKeyDown executes in GroupItem', () => {
        const mockOnKeyDown = jest.fn();

        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} mainButtonProps={{
                onKeyDown: mockOnKeyDown,
                'data-kb-key': 1,
            }}
            />
        );
        const { getByRole } = render(<ItemWithThemeDefault />);

        const buttonElement = getByRole('button', { name: /Item 001/i });
        expect(buttonElement).toBeInTheDocument();

        fireEvent.keyDown(buttonElement, { key: 'Enter', code: 'Enter' });
        expect(mockOnKeyDown).toHaveBeenCalled();
    });

    test('ItemWrapper should have correct default styles and attributes', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" />
        );
        const { container } = render(<ItemWithThemeDefault />);

        const divElement = container.querySelector('div[data-epo^="epo-item-"][part^="epo-item-"]');
        expect(divElement).toBeInTheDocument();
        if (!divElement) {
            throw new Error('No se encontró el div con el selector proporcionado');
        }

        expect(divElement).toHaveStyle(`
            cursor: pointer;
            margin-top: 0px;
            margin-right: var(--epods--space-inset-xs);
            margin-bottom: var(--epods--space-inset-xs);
            margin-left: var(--epods--space-inset-xs);
            width: 100%;
            overflow: hidden;
            border-radius: 4px;
            flex-grow: 1;
            display: flex;
        `);

        expect(divElement).toHaveAttribute('aria-disabled', 'false');

        const childDivElement = divElement.querySelector('div');
        expect(childDivElement).toBeInTheDocument();
        expect(childDivElement).toHaveAttribute('id', '0.01');
        expect(childDivElement).toHaveStyle(`
            display: flex;
            align-items: center;
            overflow: hidden;
            width: 100%;
            border-radius: 4px;
            min-height: 26px;
            background-color: transparent;
            font-size: var(--epods--dropdown-default-font-size);
        `);

        const parentDivElement = divElement.parentElement;
        expect(parentDivElement).toBeInTheDocument();
        expect(parentDivElement).toHaveStyle(`
            display: flex;
            alignItems: center;
            width: 100%;
        `);
    });

    test('ItemWrapper should have correct styles when size is compact', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" size='compact' />
        );
        const { container } = render(<ItemWithThemeDefault />);

        const divElement = container.querySelector('div[data-epo^="epo-item-"][part^="epo-item-"]');
        expect(divElement).toBeInTheDocument();
        if (!divElement) {
            throw new Error('No se encontró el div con el selector proporcionado');
        }

        const childDivElement = divElement.querySelector('div');
        expect(childDivElement).toBeInTheDocument();
        expect(childDivElement).toHaveAttribute('id', '0.01');
        expect(childDivElement).toHaveStyle(`
            min-height: 20px;
            font-size: var(--epods--dropdown-compact-font-size);
        `);
    });

    test('ItemWrapper should have correct styles when size is large', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" size='large' />
        );
        const { container, getByRole } = render(<ItemWithThemeDefault />);

        const divElement = container.querySelector('div[data-epo^="epo-item-"][part^="epo-item-"]');
        expect(divElement).toBeInTheDocument();
        if (!divElement) {
            throw new Error('No se encontró el div con el selector proporcionado');
        }

        const childDivElement = divElement.querySelector('div');
        expect(childDivElement).toBeInTheDocument();
        expect(childDivElement).toHaveStyle(`
            font-size: var(--epods--dropdown-large-font-size);
        `);
    });

    test('ItemWrapper should have correct styles when size is large and selected true', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" size='mini' selected />
        );
        const { container } = render(<ItemWithThemeDefault />);

        const divElement = container.querySelector('div[data-epo^="epo-item-"][part^="epo-item-"]');
        expect(divElement).toBeInTheDocument();
        if (!divElement) {
            throw new Error('No se encontró el div con el selector proporcionado');
        }

        const childDivElement = divElement.querySelector('div');
        expect(childDivElement).toBeInTheDocument();
        expect(childDivElement).toHaveStyle(`
            font-size: var(--epods--dropdown-mini-font-size);
            background-color: var(--epods--color-bg-active);
        `);
    });

    test('Should render split when is provided', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" split={<>I am a split</>} />
        );
        const { getAllByText } = render(<ItemWithThemeDefault />);
        const splitContent = getAllByText('I am a split');
        expect(splitContent[0]).toBeInTheDocument();
    });

    test('Should render MainButtonOption with correct default styles', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" />
        );
        const { container } = render(<ItemWithThemeDefault />);
        const mainButtonOption = container.querySelectorAll('button[data-epo="list-option-button"]');
        expect(mainButtonOption[0]).toBeInTheDocument();
        expect(mainButtonOption[0]).toHaveStyle(`
            display: flex;
            flex-grow: 1;
            align-items: center;
            border-width: 0;
            width: 100%;
            cursor: pointer;
            overflow: hidden;
            font-family: var(--epods--font-secondary);
            font-weight: 100;
        `);
    });

    test('Should render chekbox when is provided', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" showCheckbox />
        );
        const { getAllByRole } = render(<ItemWithThemeDefault />);
        const checkbox = getAllByRole('checkbox')[0];
        expect(checkbox).toBeInTheDocument();
    });

    test('Should render chekbox when is provided', () => {
        const ItemWithThemeDefault = wrappedWithTheme(
            <Item {...baseProps} id="0.01" showCheckbox />
        );
        const { getAllByRole } = render(<ItemWithThemeDefault />);
        const checkbox = getAllByRole('checkbox')[0];
        expect(checkbox).toBeInTheDocument();
    });

    test('should select multiple items when isMulti is true', () => {

        const TestMultiSelectComponent = () => {
            const { onClickHandler, selectedOption } = useSelectHandler({ isMulti: true });

            const items = [
                { id: '0.1', label: 'Item 001' },
                { id: '0.2', label: 'Item 002' },
                { id: '0.3', label: 'Item 003' },
            ];

            return (
                <div>
                    {items.map((item) => (
                        <Item
                            isMulti
                            key={item.id}
                            id={item.id}
                            label={item.label}
                            selected={selectedOption.includes(item.id)}
                            mainButtonProps={{
                                onClick: () => onClickHandler(item.id, () => { }),
                            }}
                        />
                    ))}
                </div>
            );
        };

        const { getByRole } = render(<TestMultiSelectComponent />);

        fireEvent.click(getByRole('button', { name: 'Item 001' }));
        fireEvent.click(getByRole('button', { name: 'Item 003' }));

        expect(getByRole('button', { name: 'Item 001' })).toHaveAttribute('aria-selected', 'true');
        expect(getByRole('button', { name: 'Item 003' })).toHaveAttribute('aria-selected', 'true');
    });
  });