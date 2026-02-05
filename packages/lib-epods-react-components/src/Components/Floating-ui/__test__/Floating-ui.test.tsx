import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  FloatingDropdownMenu as BaseFloatingDropdownMenu,
  FloatingContextMenu as BaseFloatingContextMenu,
  FloatingListMenu as BaseFloatingListMenu,
} from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';
import { IMenuItem, IMenuItemBase } from '../types';
import { Input } from '../../Input';
import { useContextMenu } from '../../Contextmenu';
import { MIcon } from '../../Icon';
import { generateMultiLabelItems } from '../storybook/utils/StorybookUtils';

const mockItems: IMenuItem[] = [
  {
    label: `Add document`,
    id: 'AddDocument',
    icon: 'add',
    disabled: false,
  },
  {
    label: `Remove from drawer`,
    id: 'RemoveFromDrawer',
    icon: 'remove_circle_outline',
    disabled: true,
  },
  {
    label: `Open list of documents`,
    id: 'OpenListOfDocuments',
    icon: 'close_panel',
  },
  {
    label: 'Show as results',
    id: 'ShowAsResult',
    subList: [
      {
        label: `Remove from drawer`,
        id: 'RemoveFromDrawer',
        icon: 'remove_circle_outline',
        disabled: true,
      },
      {
        label: `Open list of documents`,
        id: 'OpenListOfDocuments',
        icon: 'close_panel',
      },
    ],
  },
  {
    label: 'Combi',
    id: 'Combi',
    subList: [
      { label: <Input data-testid="epo-input" />, id: 'COMBI_DOCUMENT' },
      { label: 'Combi (Family)', id: 'COMBI_FAMILY' },
      { label: 'Combi (Ex.Fam.)', id: 'COMBI_EXTENDED_FAMILY' },
    ],
  },
];

const mockMultiLabelItems = generateMultiLabelItems([
  { firstLabel: 'Underline', secondLabel: <MIcon icon="keyboard_arrow_right" /> },
  { firstLabel: 'Comment', secondLabel: <MIcon icon="keyboard_arrow_right" />, icon: 'mode_comment' },
  { firstLabel: 'Tag', secondLabel: <MIcon icon="keyboard_arrow_right" />, icon: 'tag' },
  { firstLabel: 'Deficiency', secondLabel: <MIcon icon="keyboard_arrow_right" />, icon: 'deficiency' },
]);

describe('Floating UI', () => {
  const getBasicTestResults = ({
    Component,
    MultiLabelComponent,
    floatingUiTestId,
    mockOnClick,
    openTriggerFn,
  }: {
    Component: () => React.ReactNode;
    MultiLabelComponent: () => React.ReactNode;
    openTriggerFn: () => void;
    floatingUiTestId: string;
    mockOnClick: () => {};
  }) => {
    const expectFloatingMenu = () => {
      const floatingMenu = screen.getByTestId(floatingUiTestId);

      expect(floatingMenu).toBeInTheDocument();
    };

    it('should render the input element', async () => {
      render(<Component />);

      openTriggerFn();

      expectFloatingMenu();

      const menuItem = screen.getByText((mockItems.at(-1) as IMenuItemBase).label as string);

      fireEvent.click(menuItem);

      const inputElement = screen.getByTestId('epo-input');

      expect(inputElement).toBeInTheDocument();
    });

    it('should fire the onClick function on item click', () => {
      render(<Component />);

      openTriggerFn();

      expectFloatingMenu();

      const menuItem = screen.getByText((mockItems[0] as IMenuItemBase).label as string);

      fireEvent.click(menuItem);

      expect(mockOnClick).toHaveBeenCalledWith(mockItems[0]);
    });

    it('should open subList menu on hover', () => {
      render(<Component />);

      openTriggerFn();

      expectFloatingMenu();

      const menuItem = screen.getByText((mockItems[3] as IMenuItemBase).label as string);

      fireEvent.mouseOver(menuItem);

      const subItem = screen.getByText((mockItems[3].subList as IMenuItemBase[])[1]?.label as string);

      expect(subItem).toBeInTheDocument();
    });

    it('correctly renders list with multi-label items', () => {
      render(<MultiLabelComponent />);

      openTriggerFn();

      expectFloatingMenu();

      const floatingList = screen.getByRole('menu');

      const multiLabelItems = floatingList.childNodes;

      expect(multiLabelItems).toHaveLength(mockMultiLabelItems.length);

      const multiLabelItem = Array.from(multiLabelItems[0].childNodes);

      expect(multiLabelItem).toHaveLength(3);

      expect(multiLabelItem.filter((node) => (node as HTMLElement).getAttribute('role') === 'menuitem')).toHaveLength(
        2
      );
    });

    it('should properly navigate multi-label items', () => {
      render(<MultiLabelComponent />);

      openTriggerFn();
      expectFloatingMenu();

      const menu = screen.getByRole('menu');

      const firstGroup = menu.childNodes[0] as HTMLElement;
      const secondGroup = menu.childNodes[1] as HTMLElement;

      firstGroup.focus();

      fireEvent.keyDown(firstGroup, { key: 'ArrowRight' });

      const firstGroupSecondItem = Array.from(firstGroup.childNodes)[2] as HTMLElement;
      const secondGroupFirstItem = Array.from(secondGroup.childNodes)[0] as HTMLElement;

      expect(firstGroupSecondItem.getAttribute('tabIndex')).toBe('0');

      fireEvent.keyDown(firstGroup, { key: 'ArrowLeft' });

      expect(firstGroupSecondItem.getAttribute('tabIndex')).toBe('-1');

      fireEvent.keyDown(firstGroup, { key: 'ArrowDown' });

      expect(secondGroupFirstItem.getAttribute('tabIndex')).toBe('0');
    });
  };

  describe('FloatingDropdownMenu', () => {
    const buttonTestId = 'trigger button';
    const floatingUiTestId = 'floatingDropdownMenu-test-id';

    const mockOnClick = jest.fn();

    const FloatingDropdownMenu = ({ items }: { items?: IMenuItem[] }) => {
      const Wrapped = wrappedWithTheme(
        <BaseFloatingDropdownMenu
          items={items ?? mockItems}
          buttonComponent={<Button data-testid={buttonTestId}>Click me</Button>}
          onClick={(data) => mockOnClick(data.item)}
          overrides={{
            ulProps: { 'data-testid': floatingUiTestId } as any,
          }}
        />
      );

      return <Wrapped />;
    };

    afterEach(() => {
      cleanup();
      jest.clearAllMocks();
    });

    it('should render the trigger button & not open a menu', () => {
      render(<FloatingDropdownMenu />);

      const triggerButton = screen.getByTestId(buttonTestId);

      expect(triggerButton).toBeInTheDocument();
    });

    it('should open dropdown menu on button click', () => {
      render(<FloatingDropdownMenu />);

      const triggerButton = screen.getByTestId(buttonTestId);

      fireEvent.click(triggerButton);

      const floatingMenu = screen.getByTestId(floatingUiTestId);

      expect(floatingMenu).toBeInTheDocument();
    });

    getBasicTestResults({
      Component: () => <FloatingDropdownMenu />,
      MultiLabelComponent: () => <FloatingDropdownMenu items={mockMultiLabelItems} />,
      floatingUiTestId,
      mockOnClick,
      openTriggerFn: () => {
        const triggerButton = screen.getByTestId(buttonTestId);

        fireEvent.click(triggerButton);
      },
    });
  });

  describe('FloatingContextMenu', () => {
    const mockOnClick = jest.fn();

    const contextAreaTestId = 'context-area';
    const floatingUiTestId = 'floatingContextMenu-test-id';

    const FloatingContextMenu = ({ items }: { items?: IMenuItem[] }) => {
      const { menuProps, onContextMenu, closeContextMenu } = useContextMenu();

      return (
        <main data-testid={contextAreaTestId} onContextMenu={onContextMenu}>
          <BaseFloatingContextMenu
            menuProps={menuProps}
            closeContextMenu={closeContextMenu}
            items={items ?? mockItems}
            onClick={(data) => mockOnClick(data.item)}
            floatingOverrides={{
              floatingPropsOverrides: {
                'data-testid': floatingUiTestId,
              },
            }}
          />
        </main>
      );
    };

    const openContextMenu = () => {
      const contextArea = screen.getByTestId(contextAreaTestId);

      fireEvent.contextMenu(contextArea);
    };

    afterEach(() => {
      cleanup();
      jest.clearAllMocks();
    });

    it('should open the FloatingContextMenu in the context menu area', () => {
      render(<FloatingContextMenu />);

      openContextMenu();

      const floatingMenu = screen.getByTestId(floatingUiTestId);

      expect(floatingMenu).toBeInTheDocument();
    });

    it('should close the FloatingContextMenu on right click away from the menu', () => {
      render(<FloatingContextMenu />);

      openContextMenu();

      const floatingMenu = screen.getByTestId(floatingUiTestId);

      expect(floatingMenu).toBeInTheDocument();

      fireEvent.click(document.body);

      expect(floatingMenu).not.toBeInTheDocument();
    });

    getBasicTestResults({
      Component: () => <FloatingContextMenu />,
      MultiLabelComponent: () => <FloatingContextMenu items={mockMultiLabelItems} />,
      floatingUiTestId,
      mockOnClick,
      openTriggerFn: openContextMenu,
    });
  });

  describe('FloatingListMenu', () => {
    const mockOnClick = jest.fn();
    const floatingUiTestId = 'floatingListMenu-test-id';

    const FloatingListMenu = ({ items }: { items?: IMenuItem[] }) => {
      const Wrapped = wrappedWithTheme(
        <BaseFloatingListMenu
          items={items ?? mockItems}
          onClick={(data) => mockOnClick(data.item)}
          floatingOverrides={{
            floatingPropsOverrides: {
              'data-testid': floatingUiTestId,
            },
          }}
        />
      );
      return <Wrapped />;
    };

    it('should render FloatingListMenu without trigger', () => {
      render(<FloatingListMenu />);

      const floatingMenu = screen.getByTestId(floatingUiTestId);

      expect(floatingMenu).toBeInTheDocument();
    });

    getBasicTestResults({
      Component: () => <FloatingListMenu />,
      MultiLabelComponent: () => <FloatingListMenu items={mockMultiLabelItems} />,
      floatingUiTestId,
      mockOnClick,
      openTriggerFn: () => {},
    });
  });
});
