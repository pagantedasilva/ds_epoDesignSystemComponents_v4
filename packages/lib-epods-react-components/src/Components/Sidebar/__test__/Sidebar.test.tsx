/* eslint-disable no-script-url */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import {
  Sidebar,
  SidebarGroup,
  SidebarItem,
  SidebarMenuItem,
  SidebarMultiItem,
  SidebarSplitItem,
  SidebarSplitItemProps,
} from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import meta from '../../../meta-data.json';

describe('Sidebar with no children', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  //when there are no items, there should be an error
  const SidebarNoItems = wrappedWithTheme(<Sidebar data-testid="epo-sidebar" data-testId="sidebarNoItems"></Sidebar>);

  test('should throw an error when no children or bottomGroup are passed', () => {
    expect(function () {
      render(<SidebarNoItems />);
    }).toThrow(Error);
    // OR expect().toThrow('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
  });
});

describe('SplitOption Sidebar component', () => {
  const SidebarComponent = ({ splitItemOverrrides }: { splitItemOverrrides?: SidebarSplitItemProps }) => {
    const Wrapped = wrappedWithTheme(
      <Sidebar
        middleGroup={
          <SidebarGroup aria-label="Actions">
            <SidebarSplitItem
              icon="account_balance"
              subItems={
                <SidebarGroup aria-label="middle group">
                  <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
                    Non active sub item 1
                  </SidebarItem>
                  <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
                    Non active sub item 2
                  </SidebarItem>
                  <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
                    Non active sub item 3
                  </SidebarItem>
                </SidebarGroup>
              }
              {...splitItemOverrrides}
            />
          </SidebarGroup>
        }
        bottomGroup={
          <SidebarGroup aria-label="bottom group">
            <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
              Bottom item
            </SidebarItem>
          </SidebarGroup>
        }
      />
    );

    return <Wrapped />;
  };

  afterEach(cleanup);

  it('should render', () => {
    render(<SidebarComponent />);

    const sidebar = document.querySelector(`[data-epo='epo-sidebar-${meta.version}']`);
    expect(sidebar).toBeInTheDocument();
  });

  it('should properly override button sizes', () => {
    const leftButtonWidth = '10px';
    const rightButtonWidth = '12px';

    render(
      <SidebarComponent
        splitItemOverrrides={{
          subComponentsOverrides: {
            buttonWidthOverrides: {
              leftButtonWidth,
              rightButtonWidth,
            },
          },
        }}
      />
    );

    const splitItemGroup = document.querySelector('[data-epo="split-item-group"');

    const sidebarButtons: { [key: string]: any } = {
      sidebarLeftButton: splitItemGroup?.childNodes[0] as HTMLElement,
      sidebarRightButton: splitItemGroup?.childNodes[1] as HTMLElement,
    };

    for (const button of Object.keys(sidebarButtons)) {
      expect(sidebarButtons[button]).toHaveStyle(
        `width: ${Object.keys(sidebarButtons).indexOf(button) === 0 ? leftButtonWidth : rightButtonWidth}`
      );
    }
  });

  it('should properly override right split button', () => {
    const testId = 'split-button-test';
    render(
      <SidebarComponent
        splitItemOverrrides={{
          subComponentsOverrides: {
            splitButtonOverrides: {
              BaseButton: {
                style: {
                  color: 'red',
                },
                props: {
                  'data-testid': 'split-button-test',
                },
              },
            },
          },
        }}
      />
    );

    const rightSplitButton = screen.getByTestId(testId);

    expect(rightSplitButton).toBeInTheDocument();
    expect(rightSplitButton).toHaveStyle('color: red');
  });
});

describe('Sidebar component with default settings', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const SidebarWithThemeDefault = wrappedWithTheme(
    <div>
      <div>
        <Sidebar data-testid="epo-sidebar">
          <SidebarGroup aria-label="Actions">
            <SidebarItem icon="account_balance" as="button" data-testid="button-item">
              Menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" isActive color="error">
              Medium menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" data-testid="alink-item">
              This is a long menu item
            </SidebarItem>
            <SidebarItem icon="account_balance">
              This is a very very long menu item, This is a very very long menu item
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      </div>
      <div className={'p-m'}>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id
          est laborum.
        </p>
      </div>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<SidebarWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('Should render SidebarGroup with its correct length', () => {
    const { container, getByRole, getAllByRole } = render(
      <SidebarGroup aria-label="Actions2">
        <SidebarItem icon="account_balance" as="button" data-testid="button-item">
          Button item 1
        </SidebarItem>
        <SidebarItem icon="account_balance" data-testid="alink-item">
          Button item 2
        </SidebarItem>
      </SidebarGroup>
    );
    const nav = getByRole('navigation');
    expect(nav).toBeInTheDocument();

    const list = getByRole('list');
    expect(list).toBeInTheDocument();

    const items = getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Button item 1');
    expect(items[1]).toHaveTextContent('Button item 2');
  });

  test('is rendered', () => {
    render(<SidebarWithThemeDefault />);

    expect(screen.getByText('Menu item')).toBeInTheDocument();
    expect(screen.getByText('Medium menu item')).toBeInTheDocument();
    expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
    expect(
      screen.getByText('This is a very very long menu item, This is a very very long menu item')
    ).toBeInTheDocument();
    expect(screen.getByLabelText('collapse')).toBeInTheDocument();
    // QA Needs Review: this is to test if the collapse button is placed at the bottom of the display, but not working
    //expect(container.querySelector('div div div button[aria-label="collapse"]')).toHaveStyle('margin-top: auto');
    expect(screen.getByLabelText('collapse').parentElement?.parentElement?.parentElement).toHaveStyle(
      'margin-top: auto'
    );
  });

  test('is rendered with base icons', async () => {
    const { container } = render(<SidebarWithThemeDefault />);

    expect(screen.getByText('Menu item')).toBeInTheDocument();
    expect(screen.getByText('Medium menu item')).toBeInTheDocument();
    expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
    expect(
      screen.getByText('This is a very very long menu item, This is a very very long menu item')
    ).toBeInTheDocument();

    expect(container.querySelector('.icon-account_balance')).toBeInTheDocument();
    expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Expand'));
    expect(container.querySelector('.icon-collapsed_area')).toBeInTheDocument();
  });

  // test first item has button tag and others have a(link)
  test('should render first item as button and the rest as a(link)', () => {
    const { container } = render(<SidebarWithThemeDefault />);

    expect(screen.getByText('Menu item')).toBeInTheDocument();
    expect(screen.getByText('Medium menu item')).toBeInTheDocument();
    expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
    expect(container.querySelector('button[data-testid="button-item"]')).toBeInTheDocument();
    //expect(container.querySelector('a[data-testid="alink-item"]')).toBeInTheDocument();
    expect(container.querySelectorAll('a')).toHaveLength(3); // count a links
  });
});

describe('Sidebar with Overlay style', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  //this can be found at packages\lib-epods-react-components\src\Components\Sidebar\view.tsx, line 151 and 268
  //although, ideally, it should be done responsively
  const sidebarExpandedWidth = '380px';

  const SidebarOverlay = wrappedWithTheme(
    <div>
      <div>
        <Sidebar data-testid="epo-sidebar" asOverlay>
          <SidebarGroup aria-label="Actions">
            <SidebarItem icon="account_balance" as="button" data-testid="button-item">
              Button item
            </SidebarItem>
            <SidebarItem icon="account_balance" data-testid="alink-item">
              Link item
            </SidebarItem>
            <SidebarMenuItem
              icon="menu"
              hasTooltip={true}
              id="wrapper_sidebar_menu_item"
              isCollapsible={true}
              subItems={({ groupProps }) => (
                <div style={{ width: '250px' }}>
                  <SidebarGroup {...groupProps} aria-label={'sub group'}>
                    <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="error">
                      Sub item 1
                    </SidebarItem>
                    <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="warning">
                      Sub item 2
                    </SidebarItem>
                    <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="success">
                      Sub item 3
                    </SidebarItem>
                    <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="info">
                      Sub item 4
                    </SidebarItem>
                  </SidebarGroup>
                </div>
              )}
            >
              Nice Menu
            </SidebarMenuItem>
          </SidebarGroup>
          <SidebarMultiItem>
            <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="error">
              Sub multi 1
            </SidebarItem>
            <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="warning">
              Sub multi 2
            </SidebarItem>
            <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="success">
              Sub multi 3
            </SidebarItem>
          </SidebarMultiItem>
        </Sidebar>
      </div>
      <div className={'p-m'} style={{ margin: '300px' }}>
        <p>Paragraph text.</p>
      </div>
    </div>
  );

  test('render sidebar overlay', () => {
    const { container } = render(<SidebarOverlay />);

    expect(screen.getByText('Button item')).toBeInTheDocument();
    expect(screen.getByText('Link item')).toBeInTheDocument();
    expect(container.querySelector('.icon-account_balance')).toBeInTheDocument();
    expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();
    expect(screen.getByLabelText('Actions').parentElement?.parentElement).toHaveStyle('width:auto');
  });

  test.skip('should expand when hover menu items', () => {
    const { container } = render(<SidebarOverlay />);

    expect(screen.getByText('Button item')).toBeInTheDocument();
    expect(screen.getByText('Link item')).toBeInTheDocument();
    expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();

    fireEvent.mouseEnter(screen.getByLabelText('Actions'));

    expect(container.querySelector('[data-testid="epo-sidebar"]') as HTMLElement).toHaveStyle({
      width: '' + sidebarExpandedWidth,
    });
  });

  //ADD SCENARIO: should collapse on mouseLeave sidebar menu items

  test('should expand sidebar and icon-expand should change when expand button is clicked', () => {
    const { container } = render(<SidebarOverlay />);

    expect(screen.getByText('Button item')).toBeInTheDocument();
    expect(screen.getByText('Link item')).toBeInTheDocument();
    expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();

    const buttons = screen.getAllByRole('button');
    const expandButton = buttons[buttons.length - 1]; //verified it is this reference by console.log(buttons)
    fireEvent.click(expandButton);

    expect(container.querySelector('[data-testid="epo-sidebar"]') as HTMLElement).toHaveStyle({
      width: '' + sidebarExpandedWidth,
    });
    expect(container.querySelector('.icon-collapsed_area')).toBeInTheDocument();
  });

  test('SidebarMenuItem renders correctly', async () => {
    const { container, getByText } = render(<SidebarOverlay />);
    const wrapper = container.querySelector('#wrapper_sidebar_menu_item');
    expect(wrapper).toBeInTheDocument();

    const buttonElement = container.querySelector('button#wrapper_sidebar_menu_item') as
      | Element
      | Node
      | Document
      | Window;
    expect(buttonElement).toBeInTheDocument();
    fireEvent.click(buttonElement);

    await waitFor(() => {
      const item1 = getByText('Sub item 1');
      const item2 = getByText('Sub item 2');
      const item3 = getByText('Sub item 3');
      const item4 = getByText('Sub item 4');
      expect(item1).toBeInTheDocument();
      expect(item2).toBeInTheDocument();
      expect(item3).toBeInTheDocument();
      expect(item4).toBeInTheDocument();
    });
  });

  test('Open and close popUp on click outside', async () => {
    const { container, getByText } = render(<SidebarOverlay />);
    const popUp = container.querySelector("div[data-baseweb='popover']");
    expect(popUp).not.toBeInTheDocument();

    const buttonElement = container.querySelector('button#wrapper_sidebar_menu_item') as
      | Element
      | Node
      | Document
      | Window;
    expect(buttonElement).toBeInTheDocument();
    fireEvent.click(buttonElement);
    await waitFor(() => {
      const popUp = container.querySelector("div[data-baseweb='popover']");
      expect(popUp).toBeInTheDocument();
    });

    const outSideElm = getByText('Paragraph text.');
    expect(outSideElm).toBeInTheDocument();

    fireEvent.click(outSideElm);
    await waitFor(() => {
      const popUp = container.querySelector("div[data-baseweb='popover']");
      expect(popUp).not.toBeInTheDocument();
    });
  });

  test('Open and close popUp on Escape keyDown', async () => {
    const { container } = render(<SidebarOverlay />);
    const popUp = container.querySelector("div[data-baseweb='popover']");
    expect(popUp).not.toBeInTheDocument();

    const buttonElement = container.querySelector('button#wrapper_sidebar_menu_item') as
      | Element
      | Node
      | Document
      | Window;
    expect(buttonElement).toBeInTheDocument();

    fireEvent.click(buttonElement);
    await waitFor(() => {
      const popUp = container.querySelector("div[data-baseweb='popover']");
      expect(popUp).toBeInTheDocument();
    });

    fireEvent.keyDown(buttonElement, { key: 'Escape', code: 'Escape', keyCode: 27, charCode: 27 });
    await waitFor(() => {
      const popUp = container.querySelector("div[data-baseweb='popover']");
      expect(popUp).not.toBeVisible();
    });
  });

  test('SidebarMultiItem renders by default correctly', async () => {
    const { getByTestId } = render(<SidebarOverlay />);
    const multiItem = getByTestId('sidebar-multi-item');
    expect(multiItem).toBeInTheDocument();
    expect(multiItem).toHaveStyle(`
      position: relative;
      background: var(--epods--color-bg-secondary-active);
    `);
  });

  //ADD SCENARIO: should keep expanded if button expand is clicked and mouseLeave
});

describe('Sidebar with layout, prop & style variations', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockOnChange = jest.fn();
  const mockOnIsCollapsedChange = jest.fn();

  afterEach(() => {
    jest.restoreAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  //LAYOUT bottomGroup items «««««««««««««««««««««««««««««««««««««««««««««««««««««
  const SidebarBottomGroup = wrappedWithTheme(
    <div>
      <div>
        <Sidebar
          data-testid="epo-sidebar"
          bottomGroup={
            <SidebarGroup aria-label="Actions">
              <SidebarItem icon="account_balance" as="button" data-testid="button-item">
                Button item
              </SidebarItem>
              <SidebarItem icon="account_balance" data-testid="alink-item">
                Link item
              </SidebarItem>
            </SidebarGroup>
          }
        >
          <SidebarMultiItem active>
            <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="error">
              Sub multi2 1
            </SidebarItem>
            <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="warning">
              Sub multi2 2
            </SidebarItem>
            <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="success">
              Sub multi2 3
            </SidebarItem>
          </SidebarMultiItem>
        </Sidebar>
      </div>
      <div className={'p-m'}>
        <p>Paragraph text.</p>
      </div>
    </div>
  );

  const sidebarExpandedWidth = '380px';

  test('with sidebar items on bottomGroup', () => {
    const { container } = render(<SidebarBottomGroup />);

    expect(screen.getByText('Button item')).toBeInTheDocument();
    expect(screen.getByText('Link item')).toBeInTheDocument();
    expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();
    expect(screen.getByLabelText('Actions').parentElement).toHaveStyle('margin-top: auto'); //to verify that it is actually at the bottom
  });

  test('sidebar items on bottomGroup', () => {
    const { getByTestId } = render(<SidebarBottomGroup />);
    const multiItem = getByTestId('sidebar-multi-item');
    expect(multiItem).toBeInTheDocument();
    expect(multiItem).toHaveStyle(`
      position: relative;
      background: var(--epods--color-bg-overlays);
    `);
  });

  // PROP defaultIsCollapsed «««««««««««««««««««««««««««««««««««««««««««««««««««««
  const SidebarDefaultIsCollapsed = wrappedWithTheme(
    <div>
      <div>
        <Sidebar
          data-testid="epo-sidebar"
          defaultIsCollapsed
          onChange={mockOnChange}
          onIsCollapsedChange={mockOnIsCollapsedChange}
          middleGroup={
            <SidebarGroup aria-label="Actions2" className={`border-top border-bottom border-light`}>
              <SidebarItem icon="mode_edit" href="javascript:void(0)" hasTooltip hasSubitems>
                Middle menu item 1
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)" isCollapsible={false} size="large" color="error">
                Middle menu item 2
              </SidebarItem>
            </SidebarGroup>
          }
        >
          <SidebarGroup aria-label="Actions">
            <SidebarItem icon="account_balance" as="button" data-testid="button-item" size="mini">
              Menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" isActive size="compact">
              Medium menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" data-testid="alink-item">
              This is a long menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" hasTooltip={false}>
              This is a very very long menu item, This is a very very long menu item
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      </div>
      <div className={'p-m'}>
        <p>Paragraph text.</p>
      </div>
    </div>
  );

  test('with defaultIsCollapsed, should have width auto by default', () => {
    const { container } = render(<SidebarDefaultIsCollapsed />);

    expect(screen.getByLabelText('Actions').parentElement?.parentElement).toHaveStyle('width:auto');
    expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();
  });

  test('with defaultIsCollapsed, should have fixed width when clicked expand and icon should change', () => {
    const { container, getByText } = render(<SidebarDefaultIsCollapsed />);

    // expect((screen.getByLabelText('Actions').parentElement)?.parentElement).toHaveStyle('width:auto');
    expect(container.querySelector('[data-testid="epo-sidebar"]') as HTMLElement).toHaveStyle({ width: 'auto' });
    expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();

    fireEvent.click(getByText('Expand'));

    expect(container.querySelector('[data-testid="epo-sidebar"]') as HTMLElement).toHaveStyle({
      width: '' + sidebarExpandedWidth,
    });
    expect(container.querySelector('.icon-collapsed_area')).toBeInTheDocument();
  });

  //SIZES ««««««««««««««««««««««««««««««««««««««««««««««««««««««««««««««««««««««««

  //QA not rendering with the right styles. Needs review from dev-team
  //size("mini","compact","default","large")
  const defaultAttr = {
    fontSize: 'var(--epods--sidebar-default-font-size)',
    lineHeight: 'var(--epods--sidebar-default-line-height-size)',
    iconSize: 'var(--epods--sidebar-default-icon-size)',
    paddingTop: 'var(--epods--sidebar-default-vertical-padding)',
    paddingBottom: 'var(--epods--sidebar-default-vertical-padding)',
    paddingRight: 'var(--epods--sidebar-default-horizontal-padding)',
    paddingLeft: 'var(--epods--sidebar-default-horizontal-padding)',
  };
  const large = {
    fontSize: 'var(--epods--sidebar-large-font-size)',
    lineHeight: 'var(--epods--sidebar-large-line-height-size)',
    iconSize: 'var(--epods--sidebar-large-icon-size)',
    paddingTop: 'var(--epods--sidebar-large-vertical-padding)',
    paddingBottom: 'var(--epods--sidebar-large-vertical-padding)',
    paddingRight: 'var(--epods--sidebar-large-horizontal-padding)',
    paddingLeft: 'var(--epods--sidebar-large-horizontal-padding)',
  };
  const compact = {
    fontSize: 'var(--epods--sidebar-compact-font-size)',
    lineHeight: 'var(--epods--sidebar-compact-line-height-size)',
    iconSize: 'var(--epods--sidebar-compact-icon-size)',
    paddingTop: 'var(--epods--sidebar-compact-vertical-padding)',
    paddingBottom: 'var(--epods--sidebar-compact-vertical-padding)',
    paddingRight: 'var(--epods--sidebar-compact-horizontal-padding)',
    paddingLeft: 'var(--epods--sidebar-compact-horizontal-padding)',
  };
  const mini = {
    fontSize: 'var(--epods--sidebar-mini-font-size)',
    lineHeight: 'var(--epods--sidebar-mini-line-height-size)',
    iconSize: 'var(--epods--sidebar-mini-icon-size)',
    paddingTop: 'var(--epods--sidebar-mini-vertical-padding)',
    paddingBottom: 'var(--epods--sidebar-mini-vertical-padding)',
    paddingRight: 'var(--epods--sidebar-mini-horizontal-padding)',
    paddingLeft: 'var(--epods--sidebar-mini-horizontal-padding)',
  };

  const SidebarSizeDefault = wrappedWithTheme(
    <div>
      <div>
        <Sidebar
          data-testid="epo-sidebar"
          bottomGroup={
            <SidebarGroup aria-label="Actions">
              <SidebarItem icon="account_balance" size="default" as="button" data-testid="button-item">
                Button item
              </SidebarItem>
              <SidebarItem icon="account_balance" size="default" data-testid="alink-item">
                Link item
              </SidebarItem>
              <SidebarItem icon={<div data-testid="icon-default-size">D.I</div>} data-testid="alink-item">
                Default item
              </SidebarItem>
              <SidebarItem
                color="error"
                icon={<div data-testid="icon-large-size">L.I</div>}
                size="large"
                data-testid="alink-item"
              >
                Large item
              </SidebarItem>
              <SidebarItem icon={<div data-testid="icon-mini-size">M.I</div>} size="mini" data-testid="alink-item">
                Mini item
              </SidebarItem>
              <SidebarItem
                icon={<div data-testid="icon-compact-size">C.I</div>}
                size="compact"
                data-testid="alink-item"
              >
                Compact item
              </SidebarItem>
            </SidebarGroup>
          }
        ></Sidebar>
      </div>
      <div className={'p-m'}>
        <p>Paragraph text.</p>
      </div>
    </div>
  );

  test('with size Default', () => {
    const { container } = render(<SidebarSizeDefault />);
    const buttonItem = container.querySelector('button[data-testid="button-item"]');
    expect(buttonItem).toBeInTheDocument();
    expect(buttonItem).toHaveStyle('font-size: ' + defaultAttr.fontSize);
    /* expect(buttonItem).toHaveStyle('line-height: ' + defaultAttr.lineHeight);
    expect(buttonItem).toHaveStyle('icon-size: ' + defaultAttr.iconSize);
    expect(buttonItem).toHaveStyle('padding-top: ' + defaultAttr.paddingTop);
    expect(buttonItem).toHaveStyle('padding-bottom: ' + defaultAttr.paddingBottom);
    expect(buttonItem).toHaveStyle('padding-right: ' + defaultAttr.paddingRight);
    expect(buttonItem).toHaveStyle('padding-left: ' + defaultAttr.paddingLeft); */
    const alinkItem = container.querySelector('a[data-testid="alink-item"]');
    expect(alinkItem).toBeInTheDocument();
    expect(alinkItem).toHaveStyle('font-size: ' + defaultAttr.fontSize);
    /* expect(alinkItem).toHaveStyle('line-height: ' + defaultAttr.lineHeight);
    expect(alinkItem).toHaveStyle('icon-size: ' + defaultAttr.iconSize);
    expect(alinkItem).toHaveStyle('padding-top: ' + defaultAttr.paddingTop);
    expect(alinkItem).toHaveStyle('padding-bottom: ' + defaultAttr.paddingBottom);
    expect(alinkItem).toHaveStyle('padding-right: ' + defaultAttr.paddingRight);
    expect(alinkItem).toHaveStyle('padding-left: ' + defaultAttr.paddingLeft); */
  });

  test('Custom icon should have correct size', () => {
    const { getByTestId } = render(<SidebarSizeDefault />);
    const iconDefault = getByTestId('icon-default-size').parentElement as HTMLElement;
    expect(iconDefault).toHaveStyle(`
      line-height: var(--epods--sidebar-default-line-height-size);
      height: var(--epods--sidebar-default-line-height-size);
      color: inherit;
      margin-right: var(--epods--space-inset-s);
    `);

    const iconLarge = getByTestId('icon-large-size').parentElement as HTMLElement;
    expect(iconLarge).toHaveStyle(`
      line-height: var(--epods--sidebar-default-line-height-size);
      height: var(--epods--sidebar-default-line-height-size);
      color: var(--epods--color-red-400);
    `);

    const iconMini = getByTestId('icon-mini-size').parentElement as HTMLElement;
    expect(iconMini).toHaveStyle(`
      line-height: var(--epods--sidebar-default-line-height-size);
      height: var(--epods--sidebar-default-line-height-size);
    `);

    const iconCompact = getByTestId('icon-compact-size').parentElement as HTMLElement;
    expect(iconCompact).toHaveStyle(`
      line-height: var(--epods--sidebar-default-line-height-size);
      height: var(--epods--sidebar-default-line-height-size);
    `);
  });

  const SidebarSizeLarge = wrappedWithTheme(
    <div>
      <div>
        <Sidebar
          data-testid="epo-sidebar"
          bottomGroup={
            <SidebarGroup aria-label="Actions">
              <SidebarItem icon="account_balance" size="large" as="button" data-testid="button-item">
                Button item
              </SidebarItem>
              <SidebarItem icon="account_balance" size="large" data-testid="alink-item">
                Link item
              </SidebarItem>
            </SidebarGroup>
          }
        ></Sidebar>
      </div>
      <div className={'p-m'}>
        <p>Paragraph text.</p>
      </div>
    </div>
  );

  test('with size Large', () => {
    const { container } = render(<SidebarSizeLarge />);
    const buttonItem = container.querySelector('button[data-testid="button-item"]');
    expect(buttonItem).toBeInTheDocument();
    expect(buttonItem).toHaveStyle('font-size: ' + large.fontSize);
    /* expect(buttonItem).toHaveStyle('line-height: ' + large.lineHeight);
    expect(buttonItem).toHaveStyle('icon-size: ' + large.iconSize);
    expect(buttonItem).toHaveStyle('padding-top: ' + large.paddingTop);
    expect(buttonItem).toHaveStyle('padding-bottom: ' + large.paddingBottom);
    expect(buttonItem).toHaveStyle('padding-right: ' + large.paddingRight);
    expect(buttonItem).toHaveStyle('padding-left: ' + large.paddingLeft); */
    const alinkItem = container.querySelector('a[data-testid="alink-item"]');
    expect(alinkItem).toBeInTheDocument();
    expect(alinkItem).toHaveStyle('font-size: ' + large.fontSize);
    /* expect(alinkItem).toHaveStyle('line-height: ' + large.lineHeight);
    expect(alinkItem).toHaveStyle('icon-size: ' + large.iconSize);
    expect(alinkItem).toHaveStyle('padding-top: ' + large.paddingTop);
    expect(alinkItem).toHaveStyle('padding-bottom: ' + large.paddingBottom);
    expect(alinkItem).toHaveStyle('padding-right: ' + large.paddingRight);
    expect(alinkItem).toHaveStyle('padding-left: ' + large.paddingLeft); */
  });

  const SidebarSizeMini = wrappedWithTheme(
    <div>
      <div>
        <Sidebar
          data-testid="epo-sidebar"
          bottomGroup={
            <SidebarGroup aria-label="Actions">
              <SidebarItem icon="account_balance" size="mini" as="button" data-testid="button-item">
                Button item
              </SidebarItem>
              <SidebarItem icon="account_balance" size="mini" data-testid="alink-item">
                Link item
              </SidebarItem>
            </SidebarGroup>
          }
        ></Sidebar>
      </div>
      <div className={'p-m'}>
        <p>Paragraph text.</p>
      </div>
    </div>
  );

  test('with size Mini', () => {
    const { container, queryByTestId } = render(<SidebarSizeMini />);
    const buttonItem = container.querySelector('button[data-testid="button-item"]');
    expect(buttonItem).toBeInTheDocument();
    expect(buttonItem).toHaveStyle('font-size: ' + mini.fontSize);
    /* expect(buttonItem).toHaveStyle('line-height: ' + mini.lineHeight);
    expect(buttonItem).toHaveStyle('icon-size: ' + mini.iconSize);
    expect(buttonItem).toHaveStyle('padding-top: ' + mini.paddingTop);
    expect(buttonItem).toHaveStyle('padding-bottom: ' + mini.paddingBottom);
    expect(buttonItem).toHaveStyle('padding-right: ' + mini.paddingRight);
    expect(buttonItem).toHaveStyle('padding-left: ' + mini.paddingLeft); */
    const alinkItem = container.querySelector('a[data-testid="alink-item"]');
    expect(alinkItem).toBeInTheDocument();
    expect(alinkItem).toHaveStyle('font-size: ' + mini.fontSize);
    /* expect(alinkItem).toHaveStyle('line-height: ' + mini.lineHeight);
    expect(alinkItem).toHaveStyle('icon-size: ' + mini.iconSize);
    expect(alinkItem).toHaveStyle('padding-top: ' + mini.paddingTop);
    expect(alinkItem).toHaveStyle('padding-bottom: ' + mini.paddingBottom);
    expect(alinkItem).toHaveStyle('padding-right: ' + mini.paddingRight);
    expect(alinkItem).toHaveStyle('padding-left: ' + mini.paddingLeft); */
    const iconNext = queryByTestId('navigate_next-icon');
    expect(iconNext).not.toBeInTheDocument();
  });

  const SidebarSizeCompact = wrappedWithTheme(
    <div>
      <div>
        <Sidebar
          data-testid="epo-sidebar"
          bottomGroup={
            <SidebarGroup aria-label="Actions">
              <SidebarItem icon="account_balance" size="compact" as="button" data-testid="button-item">
                Button item
              </SidebarItem>
              <SidebarItem icon="account_balance" size="compact" data-testid="alink-item">
                Link item
              </SidebarItem>
            </SidebarGroup>
          }
        ></Sidebar>
      </div>
      <div className={'p-m'}>
        <p>Paragraph text.</p>
      </div>
    </div>
  );

  test('with size Compact', () => {
    const { container } = render(<SidebarSizeCompact />);
    const buttonItem = container.querySelector('button[data-testid="button-item"]');
    // screen.getByRole('button', { name: /Button Item/i })
    expect(buttonItem).toBeInTheDocument();
    expect(buttonItem).toHaveStyle('font-size: ' + compact.fontSize);
    /* expect(buttonItem).toHaveStyle('line-height: ' + compact.lineHeight);
    expect(buttonItem).toHaveStyle('icon-size: ' + compact.iconSize);
    expect(buttonItem).toHaveStyle('padding-top: ' + compact.paddingTop);
    expect(buttonItem).toHaveStyle('padding-bottom: ' + compact.paddingBottom);
    expect(buttonItem).toHaveStyle('padding-right: ' + compact.paddingRight);
    expect(buttonItem).toHaveStyle('padding-left: ' + compact.paddingLeft); */
    const alinkItem = container.querySelector('a[data-testid="alink-item"]');
    expect(alinkItem).toBeInTheDocument();
    expect(alinkItem).toHaveStyle('font-size:' + compact.fontSize);
    /* expect(alinkItem).toHaveStyle('line-height: ' + compact.lineHeight);
    expect(alinkItem).toHaveStyle('icon-size: ' + compact.iconSize);
    expect(alinkItem).toHaveStyle('padding-top: ' + compact.paddingTop);
    expect(alinkItem).toHaveStyle('padding-bottom: ' + compact.paddingBottom);
    expect(alinkItem).toHaveStyle('padding-right: ' + compact.paddingRight);
    expect(alinkItem).toHaveStyle('padding-left: ' + compact.paddingLeft); */
  });

  // fixable, collapseButtonPlacement ("top","bottom"), hideCollapseButton, event onIsCollapsedChange (mock jest.fn)

  // QA test has tooltip
  // wait/verify for the fix

  //test is collapsed and tooltip has placement right

  test('Should call onChange and onIsCollapsedChange event when isCollapse changes', async () => {
    const { getByLabelText } = render(<SidebarDefaultIsCollapsed />);
    const toggleCollapsed = getByLabelText('collapse');
    expect(toggleCollapsed).toBeInTheDocument();

    fireEvent.click(toggleCollapsed);
    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith(
        expect.objectContaining({
          isCollapsed: false,
          type: 'click',
        })
      );
      expect(mockOnIsCollapsedChange).toHaveBeenCalledTimes(1);
      expect(mockOnIsCollapsedChange).toHaveBeenCalledWith(true);
    });

    const toggleExpanded = getByLabelText('collapse');
    expect(toggleExpanded).toBeInTheDocument();
    fireEvent.click(toggleExpanded);
    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledTimes(2);
      expect(mockOnChange).toHaveBeenCalledWith(
        expect.objectContaining({
          isCollapsed: true,
          type: 'click',
        })
      );
      expect(mockOnIsCollapsedChange).toHaveBeenCalledTimes(2);
      expect(mockOnIsCollapsedChange).toHaveBeenCalledWith(false);
    });
  });

  test('Should render middleGroup items when is provided', () => {
    const { getByText } = render(<SidebarDefaultIsCollapsed />);
    const itemMiddle = getByText('Middle menu item 1');
    expect(itemMiddle).toBeInTheDocument();
    const itemMiddle2 = getByText('Middle menu item 2');
    expect(itemMiddle2).toBeInTheDocument();
  });

  test('SidebarItem Should render tooltip when hastooltip is true and get hovered', async () => {
    const { getAllByTestId, getByLabelText } = render(<SidebarDefaultIsCollapsed />);
    const tooltips = getAllByTestId('tooltip-sidebar-item');
    expect(tooltips[0]).toBeInTheDocument();
    expect(tooltips).toHaveLength(tooltips.length);
    expect(tooltips[0]).toBeVisible();

    const toggleExpanded = getByLabelText('collapse');
    expect(toggleExpanded).toBeInTheDocument();
    fireEvent.click(toggleExpanded);
    await waitFor(() => {
      expect(tooltips[0]).not.toBeVisible();
    });
  });

  test('Icon Should have correct size when is provided', () => {
    const { getAllByTestId, getByText, getByTestId } = render(<SidebarDefaultIsCollapsed />);
    const iconsEdit = getAllByTestId('mode_edit-icon');
    const iconSizeDefault = iconsEdit[0];
    expect(iconSizeDefault).toHaveStyle(`
      line-height: var(--epods--sidebar-default-line-height-size);
      height: var(--epods--sidebar-default-line-height-size);
      color: inherit;
      margin-right: var(--epods--space-inset-s);
    `);
    const iconNext = getByTestId('navigate_next-icon');
    expect(iconNext).toBeInTheDocument();
    expect(iconNext).toHaveStyle(`
      position: absolute;
      right: 2px;
    `);

    const iconSizeLarge = getByText('Middle menu item 2').previousElementSibling as HTMLElement;
    expect(iconSizeLarge.tagName).toBe('I');
    expect(iconSizeLarge).toHaveStyle(`
    line-height: var(--epods--sidebar-default-line-height-size);
    height: var(--epods--sidebar-default-line-height-size);
    color: var(--epods--color-red-400);
    `);

    const iconSizeMini = getByText('Menu item').previousElementSibling as HTMLElement;
    expect(iconSizeMini.tagName).toBe('I');
    expect(iconSizeMini).toHaveStyle(`
      line-height: var(--epods--sidebar-default-line-height-size);
      height: var(--epods--sidebar-default-line-height-size);
      color: inherit;
    `);

    const iconSizeCompact = getByText('Medium menu item').previousElementSibling as HTMLElement;
    expect(iconSizeCompact.tagName).toBe('I');
    expect(iconSizeCompact).toHaveStyle(`
    line-height: var(--epods--sidebar-default-line-height-size);
    height: var(--epods--sidebar-default-line-height-size);
    color: var(--epods--color-red-400);
  `);
  });
});

describe('SidebarSplitItem with layout, props', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockOnclick = jest.fn();

  const baseProps: SidebarSplitItemProps & { customTooltip?: string } = {
    hasTooltip: true,
    isCollapsible: true,
    hasSubitems: false,
    className: 'nice-className',
    customTooltip: 'Custom tooltip for item',
    isActive: true,
    icon: 'account_balance',
    triggerType: 'click',
    onClick: mockOnclick,
    subItems: () => (
      <div>
        <SidebarGroup aria-label={'sub group'}>
          <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
            Non active sub item 1
          </SidebarItem>
          <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
            Non active sub item 2
          </SidebarItem>
          <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
            Non active sub item 3
          </SidebarItem>
        </SidebarGroup>
      </div>
    ),
    subComponentsOverrides: {
      splitButtonOverrides: {
        BaseButton: {
          props: {
            'aria-label': 'navigate next',
          },
        },
      },
    },
  };

  afterEach(() => {
    jest.restoreAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const SidebarSplitItemDefault = wrappedWithTheme(
      <Sidebar>
        <SidebarSplitItem>Nice split item</SidebarSplitItem>
      </Sidebar>
    );
    const { container } = render(<SidebarSplitItemDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('SidebarSplitItem renders by default props', async () => {
    const SidebarSplitItemDefault = wrappedWithTheme(
      <Sidebar>
        <SidebarSplitItem {...baseProps} size="default">
          Nice split item
        </SidebarSplitItem>
      </Sidebar>
    );

    const { container, queryByText, getByLabelText, getByTestId, getByText } = render(<SidebarSplitItemDefault />);
    const buttons = container.querySelectorAll('button[theme="toggle-phantom"]');
    const buttonIcon = buttons[0];

    fireEvent.click(buttonIcon);
    expect(mockOnclick).toHaveBeenCalled();

    expect(buttonIcon).toHaveStyle(`
      text-align: left;
      padding-right: 0;
      padding-left: 0px;
      justify-content: center;
      width: 27px;
      display: flex;
      alignItems: stretch;
      height: 100%;
      font-size: var(--epods--sidebar-default-font-size);
      line-height: var(--epods--sidebar-default-line-height-size);
    `);

    fireEvent.mouseEnter(buttonIcon);
    await waitFor(() => {
      expect(queryByText('Custom tooltip for item')).toBeInTheDocument();
    });
    fireEvent.mouseLeave(buttonIcon);
    await waitFor(() => {
      expect(queryByText('Custom tooltip for item')).not.toBeInTheDocument();
    });

    const buttonNext = getByLabelText('navigate next');
    const wrapButtonNext = buttonNext.parentElement;
    expect(wrapButtonNext).toHaveStyle(`
      width: 16px;
      display: flex;
      align-items: stretch;
      justify-content: center;
      font-size: var(--epods--sidebar-default-font-size);
      padding-top: var(--epods--sidebar-default-vertical-padding);
      padding-bottom: var(--epods--sidebar-default-vertical-padding);
      padding-right: var(--epods--sidebar-default-horizontal-padding);
      padding-left: var(--epods--sidebar-default-horizontal-padding);
    `);

    const buttonCollapse = getByTestId('expand_area-icon').parentElement as Element | Node | Document | Window;
    fireEvent.click(buttonCollapse);
    await waitFor(() => {
      expect(getByTestId('collapsed_area-icon')).toBeInTheDocument();
      expect(wrapButtonNext).toHaveStyle(`
        width: 32px;
        display: flex;
        align-items: stretch;
        justify-content: center;
      `);

      const item = getByText('Nice split item');
      expect(item).toBeInTheDocument();
      expect(item).toHaveStyle(`
        max-width: 115px;
      `);

      const buttons = container.querySelectorAll('button[theme="toggle-phantom"]');
      const buttonIcon = buttons[0];
      expect(buttonIcon).toHaveStyle(`
        padding-left: 4.5px;
        width: 100%;
      `);
    });

    const expandedButtons = container.querySelectorAll('button[theme="toggle-phantom"]');
    const expandedButtonIcon = expandedButtons[0];
    const expandedButtonNext = getByLabelText('navigate next');

    fireEvent.mouseEnter(expandedButtonIcon);
    await waitFor(() => {
      expect(queryByText('Custom tooltip for item')).not.toBeInTheDocument();
    });

    const wrapperItem = expandedButtonIcon.querySelector('div');
    expect(wrapperItem).not.toHaveClass('sr-only');

    const iconSizeDefault = expandedButtonIcon.querySelector('i') as HTMLElement;
    expect(iconSizeDefault.tagName).toBe('I');
    expect(iconSizeDefault).toHaveStyle(`
      line-height: var(--epods--sidebar-default-line-height-size);
      height: var(--epods--sidebar-default-line-height-size);
      color: var(--epods--color-red-400);
      margin-right: var(--epods--space-inset-s);
    `);

    const wrapButtonIcon = expandedButtonIcon.parentElement;
    expect(wrapButtonIcon).toHaveStyle(`
      display: flex;
      align-items: stretch;
      justify-content: flex-start;
      overflow: hidden;
      border-bottom: 1px solid var(--epods--color-border-light);
      position: relative;
      border-right-width: 3px;
      border-right-color: var(--epods--color-bg-primary);
      border-right-style: solid;
    `);
    fireEvent.mouseEnter(expandedButtonNext);
    await waitFor(() => {
      expect(queryByText('Non active sub item 1')).not.toBeInTheDocument();
    });

    expect(expandedButtonIcon).not.toBeDisabled();
    expect(expandedButtonNext).not.toBeDisabled();
  });

  test('Should be disabled and not render the tooltip when it is disabled', async () => {
    const SidebarSplitItemProps = wrappedWithTheme(
      <Sidebar>
        <SidebarSplitItem {...baseProps} disabled={true} hasTooltip={false} isCollapsible={false} isActive={false}>
          Nice split item
        </SidebarSplitItem>
      </Sidebar>
    );
    const { container, queryByText, getByLabelText } = render(<SidebarSplitItemProps />);
    const buttonNext = getByLabelText('navigate next');
    const wrapButtonNext = buttonNext.parentElement;
    const buttons = container.querySelectorAll('button[theme="toggle-phantom"]');
    const buttonIcon = buttons[0];
    expect(buttonIcon).toBeDisabled();
    expect(buttonNext).toBeDisabled();
    const wrapperItem = buttonIcon.querySelector('div');
    expect(wrapperItem).not.toHaveClass('sr-only');
    expect(wrapperItem).toHaveStyle(`
      border-right-width: undefined;
      border-right-style: none;
    `);
    expect(wrapButtonNext).toHaveStyle(`
      width: 19px;
    `);

    fireEvent.mouseEnter(buttonIcon);
    await waitFor(() => {
      expect(queryByText('Custom tooltip for item')).not.toBeInTheDocument();
    });
  });

  test('Should render custom icon when is not a string', async () => {
    const SidebarSplitItemProps = wrappedWithTheme(
      <Sidebar>
        <SidebarSplitItem {...baseProps} icon={<div data-testid="icon-custom-split">I.S</div>}>
          Nice split item
        </SidebarSplitItem>
      </Sidebar>
    );
    const { getByTestId, container } = render(<SidebarSplitItemProps />);
    const wrapCustomIcon = getByTestId('icon-custom-split').parentElement;
    const buttons = container.querySelectorAll('button[theme="toggle-phantom"]');
    const buttonIcon = buttons[0];
    expect(wrapCustomIcon).toHaveStyle(`
      height: var(--epods--sidebar-default-line-height-size);
      line-height: var(--epods--sidebar-default-line-height-size);
    `);

    fireEvent.click(buttonIcon);
    await waitFor(() => {
      const customIcon = getByTestId('icon-custom-split');
      expect(customIcon).toBeInTheDocument();
      const wrapCustomIcon = customIcon.parentElement;
      expect(wrapCustomIcon).toHaveStyle(`
        margin-right: var(--epods--space-inset-s);
      `);
    });
  });

  test('Should render correctly with size mini', async () => {
    const SidebarSplitItemProps = wrappedWithTheme(
      <Sidebar>
        <SidebarSplitItem {...baseProps} size="mini">
          Nice split item
        </SidebarSplitItem>
      </Sidebar>
    );
    const { container, getByLabelText } = render(<SidebarSplitItemProps />);
    const buttons = container.querySelectorAll('button[theme="toggle-phantom"]');
    const buttonIcon = buttons[0];

    expect(buttonIcon).toHaveStyle(`
      width: 27px;
      padding-left: 0px;
    `);

    const buttonNext = getByLabelText('navigate next');
    const wrapButtonNext = buttonNext.parentElement;
    expect(wrapButtonNext).toHaveStyle(`
      width: 16px;
    `);
  });

  test('Should render correctly with size compact', async () => {
    const SidebarSplitItemProps = wrappedWithTheme(
      <Sidebar>
        <SidebarSplitItem {...baseProps} size="compact">
          Nice split item
        </SidebarSplitItem>
      </Sidebar>
    );
    const { container, getByLabelText } = render(<SidebarSplitItemProps />);
    const buttons = container.querySelectorAll('button[theme="toggle-phantom"]');
    const buttonIcon = buttons[0];

    expect(buttonIcon).toHaveStyle(`
      width: 27px;
      padding-left: 0px;
    `);

    const buttonNext = getByLabelText('navigate next');
    const wrapButtonNext = buttonNext.parentElement;
    expect(wrapButtonNext).toHaveStyle(`
      width: 16px;
    `);
  });

  test('Should open popover subitems when click button next', async () => {
    const SidebarSplitItemProps = wrappedWithTheme(
      <Sidebar>
        <SidebarSplitItem {...baseProps} hasSubitems triggertype="click">
          Nice split item
        </SidebarSplitItem>
      </Sidebar>
    );
    const { getByText, getByLabelText } = render(<SidebarSplitItemProps />);
    const buttonNext = getByLabelText('navigate next');

    fireEvent.click(buttonNext);
    await waitFor(() => {
      expect(getByText('Non active sub item 1')).toBeInTheDocument();
    });
  });
});
