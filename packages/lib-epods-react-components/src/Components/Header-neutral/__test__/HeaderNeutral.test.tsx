import React from 'react';
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react';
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
        enable2ndWindow
        enableSettings
        onClickEnableSettings={mockOnClickEnableSettings}
        enableAppSwitcher
        onClickEnableAppSwitcher={mockOnClikEnableAppSwitcher}
        onClickSidebarToggle={mockOnClickSidebarToggle}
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
    const { container } = render(<DPComponentDefault />);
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
    `);
    expect(sidebarToggle).toHaveClass('class_custom_sidebar_toggle')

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

    const helpButton = container.querySelector('#ds-header-help-button');
    expect(helpButton).toBeInTheDocument();
    expect(helpButton).toHaveStyle(`
      width: 36px;
      height: 36px;
    `);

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

    const openUtilityButtons = getAllByLabelText('open utility buttons list')[0];
    expect(openUtilityButtons).toBeInTheDocument();
    expect(openUtilityButtons).toHaveStyle(`
      width: 36px;
      height: 36px;
    `);
  });

  test('Should call function provided for OnClickSidebarToggle event', async() => {
    const { container } = render(<DPComponentProps />);
    const sidebarToggle = container.querySelector('button#ds-header-hamburger-menu-button') as Element | Node | Document | Window;
    expect(sidebarToggle).toBeInTheDocument();
    fireEvent.click(sidebarToggle);
    expect(mockOnClickSidebarToggle).toHaveBeenCalled();
  });

  test('Should open SideCanvas when click appSwitcherButton and close', async() => {
    const { container } = render(<DPComponentProps />);
    const appSwitcherButton = container.querySelector('#ds-header-app-switcher-button') as Element | Node | Document | Window;
    expect(appSwitcherButton).toBeInTheDocument();

    fireEvent.click(appSwitcherButton);
    await waitFor(() => {
      const buttonClose = container.querySelector('#ds-header-app-switcher-button-close') as Element | Node | Document | Window;
      expect(buttonClose).toBeInTheDocument();
      expect(buttonClose).toBeVisible();
    });

    const buttonClose = container.querySelector('#ds-header-app-switcher-button-close') as Element | Node | Document | Window;
    fireEvent.click(buttonClose);
    await waitFor(() => {
      expect(buttonClose).not.toBeInTheDocument();
      expect(buttonClose).not.toBeVisible();
    });
  });

  test('Should open SideCanvas when click settingsButton and close', async() => {
    const { container } = render(<DPComponentProps />);
    const settingsButton = container.querySelector('#ds-header-settings-button') as Element | Node | Document | Window;
    expect(settingsButton).toBeInTheDocument();

    fireEvent.click(settingsButton);
    await waitFor(() => {
      const buttonClose = container.querySelector('#ds-header-settings-button-close') as Element | Node | Document | Window;
      expect(buttonClose).toBeInTheDocument();
      expect(buttonClose).toBeVisible();
    });

    const buttonClose = container.querySelector('#ds-header-settings-button-close') as Element | Node | Document | Window;
    fireEvent.click(buttonClose);
    await waitFor(() => {
      expect(buttonClose).not.toBeInTheDocument();
      expect(buttonClose).not.toBeVisible();
    });
  });
});
