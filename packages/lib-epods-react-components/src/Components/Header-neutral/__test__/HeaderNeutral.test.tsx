import React from 'react';
import { render, screen, cleanup, fireEvent, waitFor, getByTestId } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { HeaderNeutral } from '../';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Header component', () => {
  const DPComponentDefault = wrappedWithTheme(
    <div style={{ margin: 0 }}>
      <HeaderNeutral
      />
    </div>
  );

  const mockOnClickSidebarToggle = jest.fn();
  const mockOnClikEnableAppSwitcher = jest.fn();
  const mockOnClickEnableSettings = jest.fn();
  const mockOnClickEnableHelp = jest.fn();
  const mockOnClickEnable2ndWindow = jest.fn();
  const mockOnClickExtraUtility = jest.fn();

  const extraButtons = [
    {
      label: 'Edit',
      icon: 'mode_edit',
      onClickCallback: mockOnClickExtraUtility,
      type: 'external',
      dataMatomoId: 'search',
      matomoId: 'ds-header-extra-utilities-button-1',
    },
  ];

  const DPComponentProps = wrappedWithTheme(
    <div style={{ margin: 0 }}>
      <HeaderNeutral
        zIndex={1072}
        backgroundColor='pink'
        size='compact'
        toggleSidebar
        sidebarToggleClassName='class_custom_sidebar_toggle'
        productLogo
        productLogoContainer={<div data-testid='product_logo_container'>P.I</div>}
        productLogoClassname='class_custom_product_logo'
        productName='Nice prod. name'
        enableHelp
        onClickEnableHelp={mockOnClickEnableHelp}
        helpTitle='Custom help title'
        helpContainer={<div>Custom help container</div>}
        enable2ndWindow
        onClickEnable2ndWindow={mockOnClickEnable2ndWindow}
        enableSettings
        onClickEnableSettings={mockOnClickEnableSettings}
        settingsTitle='Custom settings title'
        settingsContainer={<div>Custom settings container</div>}
        enableAppSwitcher
        onClickEnableAppSwitcher={mockOnClikEnableAppSwitcher}
        appSwitcherTitle='Custom appSwitcher title'
        onClickSidebarToggle={mockOnClickSidebarToggle}
        extraUtilityActions={extraButtons}
        leftLayout='Custom left layout'
        leftLayoutClassname='custom_left_layout_class'
        rightLayout='Custom right layout'
        rightLayoutClassname='custom_right_layout_class'
        showProductLogoTooltipWhenViewportWidthHas={1281}
        tooltipProductLogo={'tooltip custom product logo'}
      />
    </div>
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('Should render correctly with default props', () => {
    const { container, getByTestId } = render(<DPComponentDefault />);
    const headerContainer = container.querySelectorAll('header')[0];
    expect(headerContainer).toHaveStyle(`
      height: var(--epods--header-container-default-height);    
      font-size: var(--epods--font-size-base-h4);
      display: flex;
      justify-content: space-between;
      border-bottom-width: 2px;
      border-bottom-style: solid;
      border-bottom-color: var(--epods--color-bluegrey-500);
      align-items: center;
      position: relative;
      color: var(--epods--color-text-primary);
      z-index: 1051;
      min-width: 768px;  
    `);

    const sidebarToggle = container.querySelector('button#ds-header-hamburger-menu-button');
    expect(sidebarToggle).not.toBeInTheDocument();
    const secondWindowButton = container.querySelector('#ds-header-second-window-button');
    expect(secondWindowButton).not.toBeInTheDocument();
    const helpButton = container.querySelector('#ds-header-help-button');
    expect(helpButton).not.toBeInTheDocument();
    const settingsButton = container.querySelector('#ds-header-settings-button');
    expect(settingsButton).not.toBeInTheDocument();
    const appSwitcherButton = container.querySelector('#ds-header-app-switcher-button');
    expect(appSwitcherButton).not.toBeInTheDocument();
    const headerDivider = getByTestId('header-divider-component');
    expect(headerDivider).toHaveStyle(`
      border-left: 1px solid var(--epods--color-bluegrey-100);
      height: 24px;
      margin-left: 0px;
      margin-right: var(--epods--space-inset-s2);
    `);
  });

  test('Should render correctly with provided props', () => {
    const { container, getByTestId, getAllByLabelText, getByText } = render(<DPComponentProps />);
    const headerContainer = container.querySelectorAll('header')[0];
    expect(headerContainer).toHaveStyle(`
      background-color: pink;
      height: var(--epods--header-container-compact-height);
      font-size: var(--epods--font-size-base-h5);
      z-index: 1072;
    `);
    
    const sidebarToggle = container.querySelector('button#ds-header-hamburger-menu-button');
    expect(sidebarToggle).toBeInTheDocument();
    expect(sidebarToggle).toHaveStyle(`
      width: 36px;
      height: 36px;
      display: inline-flex;
      align-items: center;
    `);
    expect(sidebarToggle).toHaveClass('class_custom_sidebar_toggle');

    const iconMenu = getByTestId('menu-icon');
    expect(iconMenu).toBeInTheDocument();

    const containerOfProductLogo = getByTestId('product_logo_container');
    expect(containerOfProductLogo).toBeInTheDocument();

    const parentOfProductLogo = containerOfProductLogo.parentElement;
    expect(parentOfProductLogo).toBeInTheDocument();
    expect(parentOfProductLogo).toHaveStyle(`
      width: 36px;
      height: 36px;
    `);
    expect(parentOfProductLogo).toHaveClass('class_custom_product_logo');

    const productName = getByText('Nice prod. name');
    expect(productName).toBeInTheDocument();
    expect(productName).toHaveStyle(`
      display: var(--epods--header-product-name-display);
      padding-right: var(--epods--space-inset-s2);
      width: max-content;
    `);

    const secondWindowButton = container.querySelector('#ds-header-second-window-button');
    expect(secondWindowButton).toBeInTheDocument();
    expect(secondWindowButton).toHaveStyle(`
      width: 36px;
      height: 36px;
    `);

    const icon2ndWindow = getByTestId('window_expand-icon');
    expect(icon2ndWindow).toBeInTheDocument();

    const helpButton = container.querySelector('#ds-header-help-button');
    expect(helpButton).toBeInTheDocument();
    expect(helpButton).toHaveStyle(`
      width: 36px;
      height: 36px;
    `);

    const iconHelp = getByTestId('help-icon');
    expect(iconHelp).toBeInTheDocument();

    const settingsButton = container.querySelector('#ds-header-settings-button');
    expect(settingsButton).toBeInTheDocument();
    expect(settingsButton).toHaveStyle(`
      width: 36px;
      height: 36px;
    `);

    const iconSettings = getByTestId('settings-icon');
    expect(iconSettings).toBeInTheDocument();

    const appSwitcherButton = container.querySelector('#ds-header-app-switcher-button');
    expect(appSwitcherButton).toBeInTheDocument();
    expect(appSwitcherButton).toHaveStyle(`
      width: 36px;
      height: 36px;
    `);
    
    const iconApps = getByTestId('apps-icon');
    expect(iconApps).toBeInTheDocument();

    const extraUtilityButton = container.querySelector('#ds-header-extra-utilities-button-1');
    expect(extraUtilityButton).toBeInTheDocument();
    expect(extraUtilityButton).toHaveStyle(`
      width: 36px;
      height: 36px;
    `);
    
    const iconExtraUtility = getByTestId('mode_edit-icon');
    expect(iconExtraUtility).toBeInTheDocument();

    const openUtilityButtons = getAllByLabelText('open utility buttons list')[0];
    expect(openUtilityButtons).toBeInTheDocument();
    expect(openUtilityButtons).toHaveStyle(`
      width: 36px;
      height: 36px;
    `);

    const leftLayout = getByText('Custom left layout');
    expect(leftLayout).toBeInTheDocument();
    expect(leftLayout).toHaveClass('custom_left_layout_class');

    const rightLayout = getByText('Custom right layout');
    expect(rightLayout).toBeInTheDocument();
    expect(rightLayout).toHaveClass('custom_right_layout_class')
  });

  test('Should call function provided for OnClickSidebarToggle event', async() => {
    const { container } = render(<DPComponentProps />);
    const sidebarToggle = container.querySelector('button#ds-header-hamburger-menu-button') as Element | Node | Document | Window;
    expect(sidebarToggle).toBeInTheDocument();
    fireEvent.click(sidebarToggle);
    expect(mockOnClickSidebarToggle).toHaveBeenCalled();
  });

  test('Should open SideCanvas when click appSwitcherButton and close', async() => {
    const { container, getByText } = render(<DPComponentProps />);
    const appSwitcherButton = container.querySelector('#ds-header-app-switcher-button') as Element | Node | Document | Window;
    expect(appSwitcherButton).toBeInTheDocument();

    fireEvent.click(appSwitcherButton);
    await waitFor(() => {
      const buttonClose = container.querySelector('#ds-header-app-switcher-button-close') as Element | Node | Document | Window;
      expect(buttonClose).toBeInTheDocument();
      expect(buttonClose).toBeVisible();
      const appSwitcherTitle = getByText('Custom appSwitcher title');
      expect(appSwitcherTitle).toBeInTheDocument();
    });

    const buttonClose = container.querySelector('#ds-header-app-switcher-button-close') as Element | Node | Document | Window;
    fireEvent.click(buttonClose);
    await waitFor(() => {
      expect(buttonClose).not.toBeInTheDocument();
      expect(buttonClose).not.toBeVisible();
    });
  });

  test('Should open SideCanvas when click settingsButton and close', async() => {
    const { container, getByText } = render(<DPComponentProps />);
    const settingsButton = container.querySelector('#ds-header-settings-button') as Element | Node | Document | Window;
    expect(settingsButton).toBeInTheDocument();

    fireEvent.click(settingsButton);
    await waitFor(() => {
      const buttonClose = container.querySelector('#ds-header-settings-button-close') as Element | Node | Document | Window;
      expect(buttonClose).toBeInTheDocument();
      expect(buttonClose).toBeVisible();
      const settingsTitle = getByText('Custom settings title');
      expect(settingsTitle).toBeInTheDocument();
      const settingsContainer = getByText('Custom settings container');
      expect(settingsContainer).toBeInTheDocument();
    });

    const buttonClose = container.querySelector('#ds-header-settings-button-close') as Element | Node | Document | Window;
    fireEvent.click(buttonClose);
    await waitFor(() => {
      expect(buttonClose).not.toBeInTheDocument();
      expect(buttonClose).not.toBeVisible();
    });
  });

  test('Should call function when click window2ndButton', () => {
    const { container } = render(<DPComponentProps />);
    const window2ndButton = container.querySelector('#ds-header-second-window-button') as Element | Node | Document | Window;
    expect(window2ndButton).toBeInTheDocument();

    fireEvent.click(window2ndButton);
    expect(mockOnClickEnable2ndWindow).toHaveBeenCalled();
  });

  test('Should call function when click helpButton', async() => {
    const { container, getByText } = render(<DPComponentProps />);
    const helpButton = container.querySelector('#ds-header-help-button') as Element | Node | Document | Window;
    expect(helpButton).toBeInTheDocument();

    fireEvent.click(helpButton);
    await waitFor(() => {
      const helptTitle = getByText('Custom help title')
      expect(helptTitle).toBeInTheDocument();
      expect(helptTitle).toBeVisible();
      const helpContainer = getByText('Custom help container');
      expect(helpContainer).toBeInTheDocument();
    });
  });

  test('Should call function when click an extraUtilityButton', () => {
    const { container } = render(<DPComponentProps />);
    const extraUtilityButton = container.querySelector('#ds-header-extra-utilities-button-1') as Element | Node | Document | Window;
    expect(extraUtilityButton).toBeInTheDocument();

    fireEvent.click(extraUtilityButton);
    expect(mockOnClickExtraUtility).toHaveBeenCalled();
  });

});
