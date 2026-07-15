import React from 'react';
import { render, cleanup, fireEvent, waitFor, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { HeaderNeutral } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ActiveSideCanvas } from '../types';
import { Button } from '../../Button';
import { getTooltip } from '../Components/Utilities';

const mockIconStyles = `
      width: var(--epods--icon-large);
      height: var(--epods--icon-large);
    `;

describe('Header component', () => {
  const MockAppSwitcherContainer = ({ close }: { close: () => void }) => (
    <div data-testid="mock-app-switcher-container">
      Mocked App Switcher Container
      <Button onClick={close}>Close App Switcher</Button>
    </div>
  );

  const MockSettingsContainer = ({ close }: { close: () => void }) => (
    <div data-testid="mock-settings-container">
      Mocked Settings Container
      <Button onClick={close}>Close Settings</Button>
    </div>
  );

  const MockHelpContainer = ({ close }: { close: () => void }) => (
    <div data-testid="mock-help-container">
      Mocked Help Container
      <Button onClick={close}>Close Help</Button>
    </div>
  );

  describe('default props', () => {
    const DPComponentDefault = wrappedWithTheme(
      <div style={{ margin: 0 }}>
        <HeaderNeutral />
      </div>
    );

    const mockOnClickSidebarToggle = jest.fn();
    const mockOnClickExtraUtility = jest.fn();

    const extraButtons = [
      {
        label: 'Edit',
        icon: 'mode_edit',
        onClickCallback: mockOnClickExtraUtility,
        type: ActiveSideCanvas.EXTERNAL,
        dataMatomoId: 'search',
        matomoId: 'ds-header-extra-utilities-button-1',
      },
    ];

    const DPComponentProps = wrappedWithTheme(
      <div style={{ margin: 0 }}>
        <HeaderNeutral
          zIndex={1072}
          size="compact"
          toggleSidebar
          sidebarIconToggleClassName="class_custom_sidebar_toggle"
          productLogo
          productLogoContainer={<div data-testid="product_logo_container">P.I</div>}
          productLogoClassname="class_custom_product_logo"
          productName="Nice prod. name"
          onClickSidebarToggle={mockOnClickSidebarToggle}
          extraUtilityActions={extraButtons}
          leftLayout="Custom left layout"
          leftLayoutClassname="custom_left_layout_class"
          rightLayout="Custom right layout"
          rightLayoutClassname="custom_right_layout_class"
          showProductLogoTooltipWhenViewportWidthHas={1281}
          tooltipProductLogo={'tooltip custom product logo'}
          utilityConfigProps={{
            [ActiveSideCanvas.SECOND_WINDOW]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'Storybook 2ndWindow',
                dataProjectMatomoId: 'click-2ndWindow-project',
              },
            },
            [ActiveSideCanvas.HELP]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'help',
                dataProjectMatomoId: 'click-help-project',
              },
              sideCanvasProps: {
                title: 'Help',
                container: MockHelpContainer,
              },
            },
            [ActiveSideCanvas.SETTINGS]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'settings',
                dataProjectMatomoId: 'click-settings-project',
              },
              sideCanvasProps: {
                title: 'Settings',
                container: MockSettingsContainer,
              },
            },
            [ActiveSideCanvas.APP_SWITCHER]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'app switcher',
                dataProjectMatomoId: 'click-appSwitcher-project',
              },
              sideCanvasProps: {
                container: MockAppSwitcherContainer,
              },
            },
          }}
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

      const sidebarToggle = container.querySelector('[data-testid="header-sidebar-button"]');
      expect(sidebarToggle).not.toBeInTheDocument();

      const secondWindowButton = container.querySelector('[data-testid="Storybook 2ndWindow"]');
      expect(secondWindowButton).not.toBeInTheDocument();

      const helpButton = container.querySelector('[data-testid="help"]');
      expect(helpButton).not.toBeInTheDocument();

      const settingsButton = container.querySelector('[data-testid="settings"]');
      expect(settingsButton).not.toBeInTheDocument();

      const appSwitcherButton = container.querySelector('#ds-header-app-switcher-button');
      expect(appSwitcherButton).not.toBeInTheDocument();
    });

    test('Should render correctly with provided props', () => {
      const { container, getByTestId, getByText } = render(<DPComponentProps />);
      const headerContainer = container.querySelectorAll('header')[0];
      expect(headerContainer).toHaveStyle(`
      z-index: 1072;
    `);
      const sidebarToggle = container.querySelector('[data-testid="header-sidebar-button"]');
      expect(sidebarToggle).toBeInTheDocument();
      expect(sidebarToggle).toHaveStyle(`
      ${mockIconStyles}
      display: inline-flex;
      align-items: center;
    `);
      expect(container.querySelector('[data-testid="header-sidebar-button"] > div > i')).toHaveClass(
        'class_custom_sidebar_toggle'
      );

      const iconMenu = getByTestId('menu-icon');
      expect(iconMenu).toBeInTheDocument();

      const containerOfProductLogo = getByTestId('product_logo_container');
      expect(containerOfProductLogo).toBeInTheDocument();

      const parentOfProductLogo = containerOfProductLogo.parentElement;
      expect(parentOfProductLogo).toBeInTheDocument();
      expect(parentOfProductLogo).toHaveStyle(mockIconStyles);
      expect(parentOfProductLogo).toHaveClass('class_custom_product_logo');

      const productName = getByText('Nice prod. name');
      expect(productName).toBeInTheDocument();
      expect(productName).toHaveStyle(`
      display: var(--epods--header-product-name-display);
      padding-right: var(--epods--space-inset-s2);
      width: max-content;
    `);

      const secondWindowButton = screen.getByTestId('Storybook 2ndWindow');
      expect(secondWindowButton).toBeInTheDocument();
      expect(secondWindowButton).toHaveStyle(mockIconStyles);

      const icon2ndWindow = getByTestId('window_expand-icon');
      expect(icon2ndWindow).toBeInTheDocument();

      const helpButton = getByTestId('help');
      expect(helpButton).toBeInTheDocument();
      expect(helpButton).toHaveStyle(mockIconStyles);

      const iconHelp = getByTestId('help-icon');
      expect(iconHelp).toBeInTheDocument();

      const settingsButton = getByTestId('settings');
      expect(settingsButton).toBeInTheDocument();
      expect(settingsButton).toHaveStyle(mockIconStyles);

      const iconSettings = getByTestId('settings-icon');
      expect(iconSettings).toBeInTheDocument();

      const appSwitcherButton = getByTestId('app switcher');
      expect(appSwitcherButton).toBeInTheDocument();
      expect(appSwitcherButton).toHaveStyle(mockIconStyles);
      const iconApps = getByTestId('apps-icon');
      expect(iconApps).toBeInTheDocument();

      const extraUtilityButton = getByTestId('Edit');
      expect(extraUtilityButton).toBeInTheDocument();
      expect(extraUtilityButton).toHaveStyle(mockIconStyles);

      const iconExtraUtility = getByTestId('mode_edit-icon');
      expect(iconExtraUtility).toBeInTheDocument();

      const leftLayout = getByText('Custom left layout');
      expect(leftLayout).toBeInTheDocument();
      expect(leftLayout).toHaveClass('custom_left_layout_class');

      const rightLayout = getByText('Custom right layout');
      expect(rightLayout).toBeInTheDocument();
      expect(rightLayout).toHaveClass('custom_right_layout_class');
    });

    test('Should call function provided for OnClickSidebarToggle event', async () => {
      render(<DPComponentProps />);
      const sidebarToggle = screen.getByTestId('header-sidebar-button') as Element | Node | Document | Window;
      expect(sidebarToggle).toBeInTheDocument();
      fireEvent.click(sidebarToggle);
      expect(mockOnClickSidebarToggle).toHaveBeenCalled();
    });

    test('sidebar button is hidden and no header dividers exist by default', () => {
      render(<DPComponentDefault />);

      const sidebarButton = screen.queryByTestId('header-sidebar-button');
      expect(sidebarButton).not.toBeInTheDocument();

      const headerDividers = screen.queryAllByTestId('header-neutral-header-divider');
      expect(headerDividers).toHaveLength(0);
    });

    test('sidebar button is displayed and two header dividers exist when configured', () => {
      render(<DPComponentProps />);

      const sidebarButton = screen.queryByTestId('header-sidebar-button');
      expect(sidebarButton).toBeInTheDocument();

      const headerDividers = screen.getAllByTestId('header-neutral-header-divider');
      expect(headerDividers).toHaveLength(2);
    });

    test('renders layout divider only when leftLayout is provided', () => {
      const WrappedNoLayout = wrappedWithTheme(<HeaderNeutral />);
      const { rerender } = render(<WrappedNoLayout />);

      expect(screen.queryAllByTestId('header-neutral-header-divider')).toHaveLength(0);

      const WrappedWithLayout = wrappedWithTheme(<HeaderNeutral leftLayout={<span>Left content</span>} />);
      rerender(<WrappedWithLayout />);

      expect(screen.getAllByTestId('header-neutral-header-divider')).toHaveLength(1);
    });

    test('Should open SideCanvas when click appSwitcherButton and close', async () => {
      const { container, getByText, getByTestId } = render(<DPComponentProps />);
      const appSwitcherButton = getByTestId('app switcher') as Element | Node | Document | Window;
      expect(appSwitcherButton).toBeInTheDocument();

      fireEvent.click(appSwitcherButton);
      await waitFor(() => {
        const appSwitcherItem = getByTestId('mock-app-switcher-container') as Element | Node | Document | Window;
        expect(appSwitcherItem).toBeInTheDocument();
      });

      const buttonClose = getByText('Close App Switcher') as Element | Node | Document | Window;
      fireEvent.click(buttonClose);
      await waitFor(() => {
        expect(buttonClose).not.toBeInTheDocument();
        expect(buttonClose).not.toBeVisible();
      });
    });

    test('Should call function when click an extraUtilityButton', () => {
      const { getByTestId } = render(<HeaderNeutral extraUtilityActions={extraButtons} />);

      const extraUtilityButton = getByTestId('Edit') as Element | Node | Document | Window;
      expect(extraUtilityButton).toBeInTheDocument();

      fireEvent.click(extraUtilityButton);
      expect(mockOnClickExtraUtility).toHaveBeenCalled();
    });
  });

  describe('Settings section', () => {
    test('closes the side canvas when the close button inside the settings container is clicked', () => {
      const mockOnSettingsMock = jest.fn();

      render(
        <HeaderNeutral
          utilityConfigProps={{
            [ActiveSideCanvas.SETTINGS]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'settings',
                dataProjectMatomoId: 'click-settings-project',
                onClick: mockOnSettingsMock,
              },
              sideCanvasProps: {
                title: 'Settings',
                container: MockSettingsContainer,
              },
            },
          }}
        />
      );

      const settingsButton = screen.getByTestId('settings');
      fireEvent.click(settingsButton);
      expect(mockOnSettingsMock).toHaveBeenCalled();

      const container = screen.getByTestId('mock-settings-container');
      expect(container).toBeInTheDocument();

      const closeBtn = screen.getByText('Close Settings');
      fireEvent.click(closeBtn);
      expect(screen.queryByTestId('mock-settings-container')).not.toBeInTheDocument();
    });

    test('closes the side canvas if user clicks outside (for settings)', () => {
      render(
        <HeaderNeutral
          utilityConfigProps={{
            [ActiveSideCanvas.SETTINGS]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'settings',
                dataProjectMatomoId: 'click-settings-project',
              },
              sideCanvasProps: {
                title: 'Settings',
                container: MockSettingsContainer,
              },
            },
          }}
        />
      );

      const settingsButton = screen.getByTestId('settings');
      fireEvent.click(settingsButton);
      expect(screen.getByTestId('mock-settings-container')).toBeInTheDocument();

      fireEvent.click(document.body);
      expect(screen.queryByTestId('mock-settings-container')).not.toBeInTheDocument();
    });

    test('side canvas updates its state to SETTINGS when the settings button is toggled', () => {
      render(
        <HeaderNeutral
          utilityConfigProps={{
            [ActiveSideCanvas.SETTINGS]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'settings',
                dataProjectMatomoId: 'click-settings-project',
              },
              sideCanvasProps: {
                title: 'Settings',
                container: MockSettingsContainer,
              },
            },
          }}
        />
      );

      const settingsButton = screen.getByTestId('settings');
      fireEvent.click(settingsButton);

      expect(screen.getByText('Settings')).toBeInTheDocument();
    });
  });

  describe('Help section', () => {
    test('closes the side canvas when the close button inside the help container is clicked', () => {
      const mockOnHelpMock = jest.fn();

      render(
        <HeaderNeutral
          utilityConfigProps={{
            [ActiveSideCanvas.HELP]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'help',
                dataProjectMatomoId: 'click-help-project',
                onClick: mockOnHelpMock,
              },
              sideCanvasProps: {
                title: 'Help',
                container: MockHelpContainer,
              },
            },
          }}
        />
      );

      const helpButton = screen.getByTestId('help');
      fireEvent.click(helpButton);

      const container = screen.getByTestId('mock-help-container');
      expect(mockOnHelpMock).toHaveBeenCalled();
      expect(container).toBeInTheDocument();

      const closeBtn = screen.getByText('Close Help');
      fireEvent.click(closeBtn);
      expect(screen.queryByTestId('mock-help-container')).not.toBeInTheDocument();
    });

    test('closes the side canvas if user clicks outside (for help)', () => {
      render(
        <HeaderNeutral
          utilityConfigProps={{
            [ActiveSideCanvas.HELP]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'help',
                dataProjectMatomoId: 'click-help-project',
              },
              sideCanvasProps: {
                title: 'Help',
                container: MockHelpContainer,
              },
            },
          }}
        />
      );

      const helpButton = screen.getByTestId('help');
      fireEvent.click(helpButton);
      expect(screen.getByTestId('mock-help-container')).toBeInTheDocument();

      fireEvent.click(document.body);
      expect(screen.queryByTestId('mock-help-container')).not.toBeInTheDocument();
    });

    test('side canvas updates its state to HELP when the help button is toggled', () => {
      render(
        <HeaderNeutral
          utilityConfigProps={{
            [ActiveSideCanvas.HELP]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'help',
                dataProjectMatomoId: 'click-help-project',
              },
              sideCanvasProps: {
                title: 'Help',
                container: MockHelpContainer,
              },
            },
          }}
        />
      );

      const helpButton = screen.getByTestId('help');
      fireEvent.click(helpButton);

      expect(screen.getByText('Help')).toBeInTheDocument();
    });
  });

  describe('SidebarToggle tooltip sync with sidebarIsOpen prop', () => {
    const SidebarTestHarness = ({ open }: { open: boolean }) => (
      <HeaderNeutral
        toggleSidebar
        sidebarIsOpen={open}
        onClickSidebarToggle={() => undefined}
        sidebarButton={{ tooltip: { open: 'Collapse sidebar', close: 'Expand sidebar' } }}
      />
    );

    test('sidebar aria-expanded is false when sidebarIsOpen is false', () => {
      const { getByTestId } = render(<SidebarTestHarness open={false} />);

      expect(getByTestId('header-sidebar-button')).toHaveAttribute('aria-expanded', 'false');
    });

    test('sidebar aria-expanded reflects prop-driven sidebarIsOpen changes', () => {
      const { rerender, getByTestId } = render(<SidebarTestHarness open={false} />);

      rerender(<SidebarTestHarness open={true} />);

      expect(getByTestId('header-sidebar-button')).toHaveAttribute('aria-expanded', 'true');
    });
  });

  describe('ProductLogo keyboard accessibility', () => {
    test('product logo is focusable when tooltip is configured and viewport is narrow', () => {
      const { getByRole } = render(
        <HeaderNeutral
          productLogo
          productLogoContainer={<div>Logo</div>}
          tooltipProductLogo="Digital File Repository"
          showProductLogoTooltipWhenViewportWidthHas={99999}
        />
      );

      const logoImg = getByRole('img', { name: 'Digital File Repository' });
      expect(logoImg).toBeInTheDocument();
      expect(logoImg).toHaveAttribute('tabindex', '0');
    });

    test('product logo is not focusable when viewport is above the threshold', () => {
      const { queryByRole } = render(
        <HeaderNeutral
          productLogo
          productLogoContainer={<div>Logo</div>}
          tooltipProductLogo="Digital File Repository"
          showProductLogoTooltipWhenViewportWidthHas={0}
        />
      );

      expect(queryByRole('img', { name: 'Digital File Repository' })).not.toBeInTheDocument();
    });
  });

  describe('Extra utility action tooltip', () => {
    test('uses tooltip prop as the accessible label when provided', () => {
      const { getByRole } = render(
        <HeaderNeutral
          extraUtilityActions={[
            {
              label: 'MyAction',
              icon: 'mode_edit',
              type: ActiveSideCanvas.NONE,
              tooltip: 'My custom tooltip',
            },
          ]}
        />
      );

      expect(getByRole('button', { name: 'MyAction' })).toBeInTheDocument();
    });

    test('falls back to label as tooltip when no tooltip prop is provided', () => {
      const { getByRole } = render(
        <HeaderNeutral
          extraUtilityActions={[
            {
              label: 'FallbackAction',
              icon: 'mode_edit',
              type: ActiveSideCanvas.NONE,
            },
          ]}
        />
      );

      expect(getByRole('button', { name: 'FallbackAction' })).toBeInTheDocument();
    });
  });

  describe('getTooltip function', () => {
    test('returns default tooltip when no tooltip is provided', () => {
      const result = getTooltip(false, 'default tooltip', undefined);
      expect(result).toBe('default tooltip');
    });

    test('returns tooltip when tooltip as a string is provided', () => {
      const result = getTooltip(true, 'default tooltip', 'tooltip open help');
      expect(result).toBe('tooltip open help');
    });

    test('returns open tooltip when open tooltip is provided', () => {
      const result = getTooltip(false, 'default tooltip', { open: 'close help', close: 'open help' });
      expect(result).toBe('open help');
    });

    test('returns close tooltip when close tooltip is provided', () => {
      const result = getTooltip(true, 'default tooltip', { open: 'close help', close: 'open help' });
      expect(result).toBe('close help');
    });
  });

  describe('Appswitcher section', () => {
    test('closes the side canvas when the close button inside the app switcher container is clicked', () => {
      const mockOnClickAppwitcherMock = jest.fn();

      render(
        <HeaderNeutral
          utilityConfigProps={{
            [ActiveSideCanvas.APP_SWITCHER]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'App switcher',
                dataProjectMatomoId: 'click-app-switcher-project',
                onClick: mockOnClickAppwitcherMock,
              },
              sideCanvasProps: {
                title: 'App switcher',
                container: MockAppSwitcherContainer,
              },
            },
          }}
        />
      );

      const appSwitcherButton = screen.getByTestId('App switcher');
      fireEvent.click(appSwitcherButton);

      const container = screen.getByTestId('mock-app-switcher-container');
      expect(mockOnClickAppwitcherMock).toHaveBeenCalled();
      expect(container).toBeInTheDocument();

      const closeBtn = screen.getByText('Close App Switcher');
      fireEvent.click(closeBtn);
      expect(screen.queryByTestId('mock-app-switcher-container')).not.toBeInTheDocument();
    });

    test('closes the side canvas if user clicks outside (for app switcher)', () => {
      render(
        <HeaderNeutral
          utilityConfigProps={{
            [ActiveSideCanvas.APP_SWITCHER]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'App switcher',
                dataProjectMatomoId: 'click-app-switcher-project',
              },
              sideCanvasProps: {
                title: 'App switcher',
                container: MockAppSwitcherContainer,
              },
            },
          }}
        />
      );

      const appSwitcherButton = screen.getByTestId('App switcher');
      fireEvent.click(appSwitcherButton);
      expect(screen.getByTestId('mock-app-switcher-container')).toBeInTheDocument();

      fireEvent.click(document.body);
      expect(screen.queryByTestId('mock-app-switcher-container')).not.toBeInTheDocument();
    });

    test('side canvas updates its state to App switcher when the help button is toggled', () => {
      render(
        <HeaderNeutral
          utilityConfigProps={{
            [ActiveSideCanvas.APP_SWITCHER]: {
              buttonProps: {
                isEnabled: true,
                tooltip: 'App switcher',
                dataProjectMatomoId: 'click-app-switcher-project',
              },
              sideCanvasProps: {
                title: 'App switcher',
                container: MockAppSwitcherContainer,
              },
            },
          }}
        />
      );

      const helpButton = screen.getByTestId('App switcher');
      fireEvent.click(helpButton);

      expect(screen.getByRole('heading', { name: 'App switcher' })).toBeInTheDocument();
    });
  });
});
