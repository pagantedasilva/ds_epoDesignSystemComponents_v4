/* eslint-disable no-script-url */
import React from 'react';
import { render, screen, cleanup, waitFor, fireEvent, prettyDOM } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Sidebar, SidebarItem, SidebarGroup } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { debug } from 'console';

describe('Sidebar with no children', () => {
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

describe('Sidebar component with default settings', () => {
  const SidebarWithThemeDefault = wrappedWithTheme(
    <div>
      <div>
        <Sidebar data-testid="epo-sidebar">
          <SidebarGroup aria-label="Actions">
            <SidebarItem icon="account_balance" as="button" data-testid="button-item">
              Menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" isactive="true">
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
    expect(container.querySelectorAll('a').length).toEqual(3); // count a links
  });
});

describe('Sidebar with Overlay style', () => {
  afterEach(cleanup);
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
          </SidebarGroup>
        </Sidebar>
      </div>
      <div className={'p-m'}>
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

  xtest('should expand when hover menu items', () => {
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

  //ADD SCENARIO: should keep expanded if button expand is clicked and mouseLeave
});

describe('Sidebar with layout, prop & style variations', () => {
  afterEach(cleanup);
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
        ></Sidebar>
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

  // PROP defaultIsCollapsed «««««««««««««««««««««««««««««««««««««««««««««««««««««
  const SidebarDefaultIsCollapsed = wrappedWithTheme(
    <div>
      <div>
        <Sidebar data-testid="epo-sidebar" defaultIsCollapsed>
          <SidebarGroup aria-label="Actions">
            <SidebarItem icon="account_balance" as="button" data-testid="button-item">
              Menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" isactive="true">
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
    const { container } = render(<SidebarDefaultIsCollapsed />);

    // expect((screen.getByLabelText('Actions').parentElement)?.parentElement).toHaveStyle('width:auto');
    expect(container.querySelector('[data-testid="epo-sidebar"]') as HTMLElement).toHaveStyle({ width: 'auto' });
    expect(container.querySelector('.icon-expand_area')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Expand'));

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
    const { container } = render(<SidebarSizeMini />);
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
});
