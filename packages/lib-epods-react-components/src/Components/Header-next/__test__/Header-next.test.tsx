import { cleanup, render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { EPOLogo } from '../EPOLogo';
import { Header } from '../index';
import { KeyboardShortcutsProvider } from '../../../Lib/KeyboardShortcuts';
import { headerShortcuts } from '../shortcuts/headerShortcuts';
import meta from '../../../meta-data.json';

describe('Header-next component', () => {
  // https://github.com/maslianok/react-resize-detector#testing-with-enzyme-and-jest
  const { ResizeObserver } = window;

  const mockTypeSearchBar = jest.fn();
  const mockClickEpoLogo = jest.fn();
  const mockClickProductName = jest.fn();
  const mockClickAvatar = jest.fn();
  const mockClickGlobalMenu = jest.fn();
  const mockClickVoiceCommand = jest.fn();
  const mockClickLangSelector = jest.fn();
  const mockClickGlobalSearch = jest.fn();
  const mockClickSettings = jest.fn();
  const mockClickSecondWindow = jest.fn();
  const mockClickHelp = jest.fn();
  const mockClickShortcuts = jest.fn();
  const mockClickConnectivityStatus = jest.fn();

  beforeEach(() => {
    //@ts-ignore
    delete window.ResizeObserver;
    window.ResizeObserver = jest.fn().mockImplementation(() => ({
      observe: jest.fn(),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
    }));
  });

  afterEach(() => {
    window.ResizeObserver = ResizeObserver;
    jest.restoreAllMocks();

    cleanup();
  });
  expect.extend(toHaveNoViolations);

  const HeaderNextDefault = wrappedWithTheme(
    <div id="theme-switcher-control" className="light">
      <KeyboardShortcutsProvider allShortcuts={headerShortcuts} workspace="UNIT_TEST">
        <Header
          data-testid="epo-header-test"
          backgroundColor="var(--epods--color-bg)"
          zIndex={101}
          epoLogo
          onClickEpoLogo={() => mockClickEpoLogo('EPO logo click test')}
          neutralLogo={
            <a
              href="https://www.epo.org"
              title="Go to EPO Homepage"
              aria-label="Go to EPO Homepage"
              data-testid="epo-logo-anchor"
            >
              <img src="https://via.placeholder.com/125x60" alt="Logo placeholder" />
            </a>
          }
          productName="EPO Header-next Test"
          onClickProductName={() => mockClickProductName('test click product name')}
          hamburgerMenu
          languageSelector
          onClickSettings={() => mockClickSettings('test click settings')}
          settings
          searchButton
          globalNavigation
          search
          onSearchType={() => mockTypeSearchBar('test type search bar')}
          onClickSearchButton={() => mockClickGlobalSearch('Test click search button')}
          connectivityStatus
          help
          voiceCommand
          onClickConnectivityStatus={() => mockClickConnectivityStatus('test Connectivity Status')}
          onClickVoiceCommand={() => mockClickVoiceCommand('test language selector')}
          secondWindow
          onClickSecondWindow={() => mockClickSecondWindow('test click second window')}
          onClickLanguageSelector={() => mockClickLangSelector('test language selector')}
          themeSwitch
          username="John Doe"
          onClickAvatar={() => mockClickAvatar('avatar test click')}
          keyboardShortcut
          onClickKeyboardShortcut={() => mockClickShortcuts('test click Shortcuts')}
          onClickHelp={() => mockClickHelp('test click help')}
          isAppSwitcherDraggable
          loggedInUser={{
            userId: '1',
            userName: 'Pedro Agante Da Silva',
            projects: [
              {
                id: 1,
                label: 'Ansera',
                icon: 'ansera_logo',
                url: 'https://endurance.internal.epo.org/ansera/osa/',
                iconSource: 'ICON',
              },
              {
                id: 2,
                label: 'Added matter check',
                icon: 'added_matter_check',
                url: '',
                iconSource: 'ICON',
              },
              {
                id: 3,
                label: 'BMCD',
                icon: 'BMCD_logo',
                url: '',
                iconSource: 'ICON',
              },
              {
                id: 4,
                label: 'Classera',
                icon: 'classera_logo',
                url: '',
                iconSource: 'ICON',
              },
              {
                id: 5,
                label: 'DFR',
                icon: 'dfr',
                url: 'https://batavia.internal.epo.org/digital-file-repository/digital-file-repository-frontend-prod/',
                iconSource: 'ICON',
              },
              {
                id: 6,
                label: 'OPUS',
                icon: 'OPUS_logo',
                url: '',
                iconSource: 'ICON',
              },
              {
                id: 7,
                label: 'Task manager',
                icon: 'task_management_logo',
                url: '',
                iconSource: 'ICON',
              },
              {
                id: 8,
                label: 'Dossier portfolio',
                icon: 'dossier_portfolio_logo',
                url: '',
                iconSource: 'ICON',
              },
            ],
          }}
        />
      </KeyboardShortcutsProvider>
    </div>
  );

  test('epo logo test', () => {
    const DPComponentDefault = wrappedWithTheme(
      <div style={{ margin: 0 }}>
        <EPOLogo
          id="header-basic"
          logo={'./EPO-logo.gif'}
          appName="This is a title"
          globalMenu
          onClickGlobalMenu={() => mockClickGlobalMenu('global menu test click')}
          leftSide={<div></div>}
          rightSide={<div></div>}
          backgroundColor="white"
          zIndex={100}
        />
      </div>
    );
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('img')).toBeInTheDocument();
  });

  xtest('has no a11y errors', async () => {
    const { container } = render(<HeaderNextDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<HeaderNextDefault />);
    expect(getByTestId('epo-header-test')).toMatchSnapshot();
  });

  test('has all props', () => {
    const { container } = render(<HeaderNextDefault />);
    expect(container.querySelectorAll('img').length).toEqual(3); //EPO logo, placeholder, avatar
    expect(screen.getByText('EPO Header-next Test')).toBeInTheDocument();
    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.getByLabelText('open/close global search')).toBeInTheDocument();
    expect(container.querySelector("button[aria-label='connectivity status: whatstatus']")).toBeInTheDocument();
    expect(container.querySelector("button[aria-label='switch language']")).toBeInTheDocument();
    expect(screen.getByText('En')).toBeInTheDocument();
    expect(container.querySelector("button[aria-label='start/stop voice command']")).toBeInTheDocument();
    expect(container.querySelector("button[aria-label='switch to dark/light theme']")).toBeInTheDocument();
    expect(container.querySelector("button[aria-label='second window']")).toBeInTheDocument();
    expect(container.querySelector("button[aria-label='keyboard shortcut']")).toBeInTheDocument();
    expect(container.querySelector("button[aria-label='settings']")).toBeInTheDocument();
    expect(container.querySelector("button[aria-label='help']")).toBeInTheDocument();
    expect(container.querySelector("button[aria-label='global navigation']")).toBeInTheDocument();
    expect(container.querySelector('header')).toHaveStyle('background-color: var(--epods--color-bg)');
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  test('keyboard shortcut menu tooltip is rendered on hover', async () => {
    render(<HeaderNextDefault />);

    expect(screen.getByLabelText('keyboard shortcut')).toBeInTheDocument();
    const button = screen.getByLabelText('keyboard shortcut');

    userEvent.hover(button);

    waitFor(() => {
      screen.getByText('menu');
    });
  });

  test('global navigation tooltip is rendered on hover', async () => {
    render(<HeaderNextDefault />);

    expect(screen.getByLabelText('global navigation')).toBeInTheDocument();

    const button = screen.getByLabelText('global navigation');

    userEvent.hover(button);

    waitFor(() => {
      screen.getByLabelText('Close');
    });
  });

  test('should open global navigation drawer when button clicked', async () => {
    const { container } = render(<HeaderNextDefault />);
    const button = container.querySelector('button[aria-label="global navigation"]');
    if (button) {
      userEvent.click(button);
    }
    waitFor(() => {
      expect(container.querySelector('.epods-switcher-logo')).toBeInTheDocument();
    });
  });

  test('EPO logo has link to homepage', () => {
    render(<HeaderNextDefault />);
    const logoAnchorElement: HTMLAnchorElement = screen.getByTestId('epo-logo-anchor');
    expect(logoAnchorElement).toBeDefined();
    expect(logoAnchorElement).toHaveAttribute('href', 'https://www.epo.org');
  });

  test('click on EPO logo should trigger its function', async () => {
    render(<HeaderNextDefault />);

    const epoLogo: HTMLElement = screen.getByAltText('Logo of the European Patent Office');
    expect(epoLogo).toBeDefined();

    userEvent.click(epoLogo);

    waitFor(() => {
      expect(mockClickEpoLogo).toHaveBeenCalledWith('EPO logo click test');
    });
  });

  test('click on product name should trigger its function', async () => {
    render(<HeaderNextDefault />);

    const productName: HTMLElement = screen.getByText('EPO Header-next Test');
    expect(productName).toBeDefined();

    userEvent.click(productName);

    waitFor(() => {
      expect(mockClickProductName).toHaveBeenCalledWith('test click product name');
    });
  });

  test('onKeyDown on search bar should trigger its function', async () => {
    render(<HeaderNextDefault />);

    const searchBar: HTMLElement = screen.getByLabelText('search text');
    expect(searchBar).toBeDefined();

    userEvent.type(searchBar, 'testquery{enter}');

    waitFor(() => {
      expect(mockTypeSearchBar).toHaveBeenCalled();
    });
  });

  test('should switch theme when button clicked', async () => {
    const { container } = render(<HeaderNextDefault />);
    const themeSwitch: HTMLElement = screen.getByLabelText('switch to dark/light theme');
    expect(container.querySelector('div [id="theme-switcher-control"]')).toHaveClass('light');

    userEvent.click(themeSwitch);
    waitFor(() => {
      expect(container.querySelector('div [id="theme-switcher-control"]')).toHaveClass('dark');
    });

    userEvent.click(themeSwitch);
    waitFor(() => {
      expect(container.querySelector('div [id="theme-switcher-control"]')).toHaveClass('light');
    });
  });

  test('click on avatar should trigger its function', async () => {
    render(<HeaderNextDefault />);
    const avatar: HTMLElement = screen.getByLabelText('John Doe');
    expect(avatar).toBeDefined();

    userEvent.click(avatar);

    waitFor(() => {
      expect(mockClickAvatar).toHaveBeenCalledWith('avatar test click');
    });
  });

  test('click on language from dropdown should trigger event', async () => {
    render(<HeaderNextDefault />);

    const langSwitcher: HTMLElement = screen.getByLabelText('switch language');
    expect(langSwitcher).toBeDefined();

    userEvent.click(langSwitcher);

    waitFor(() => {
      const frenchLang = screen.getByText('français');
      expect(frenchLang).toBeInTheDocument();
      userEvent.click(frenchLang);
      expect(mockClickLangSelector).toHaveBeenCalled();
      expect(frenchLang).not.toBeInTheDocument();
      expect(screen.getByText('Fr')).toBeInTheDocument();
      userEvent.click(langSwitcher);
      userEvent.click(screen.getByText('Deutsch'));
      expect(screen.getByText('De')).toBeInTheDocument();
      userEvent.click(langSwitcher);
      userEvent.click(screen.getByText('English'));
      expect(screen.getByText('En')).toBeInTheDocument();
    });
  });

  test('click voiceCommand should trigger its function', async () => {
    render(<HeaderNextDefault />);

    const voiceCom: HTMLElement = screen.getByTestId('voiceCommand');
    expect(voiceCom).toBeDefined();

    userEvent.click(voiceCom);

    waitFor(() => {
      expect(mockClickVoiceCommand).toHaveBeenCalled();
    });
  });

  test('click global search should trigger its function', async () => {
    render(<HeaderNextDefault />);

    const globalSearch: HTMLElement = screen.getByLabelText('open/close global search');
    expect(globalSearch).toBeDefined();

    userEvent.click(globalSearch);

    waitFor(() => {
      expect(mockClickGlobalSearch).toHaveBeenCalled();
    });
  });

  test('click second window should trigger its function', async () => {
    render(<HeaderNextDefault />);

    const secWind: HTMLElement = screen.getByLabelText('second window');
    expect(secWind).toBeDefined();

    userEvent.click(secWind);

    waitFor(() => {
      expect(mockClickSecondWindow).toHaveBeenCalled();
    });
  });

  test('click help should trigger its function', async () => {
    render(<HeaderNextDefault />);

    const help: HTMLElement = screen.getByLabelText('help');
    expect(help).toBeDefined();

    userEvent.click(help);

    waitFor(() => {
      expect(mockClickHelp).toHaveBeenCalled();
    });
  });

  test('click settings button should trigger its function', async () => {
    render(<HeaderNextDefault />);

    const settings: HTMLElement = screen.getByLabelText('settings');
    expect(settings).toBeDefined();

    userEvent.click(settings);

    waitFor(() => {
      expect(mockClickSettings).toHaveBeenCalled();
    });
  });

  test('click on close icon should close settings drawer when drawer open', async () => {
    const setIsHeaderSideCanvasOpenMock = jest.fn();
    const setActiveSideCanvasMock = jest.fn();
    const props = {
      setIsHeaderSideCanvasOpen: setIsHeaderSideCanvasOpenMock,
      setActiveSideCanvas: setActiveSideCanvasMock
    };
    const { container } = render(<HeaderNextDefault/>);

    const settings: HTMLElement = screen.getByLabelText('settings');
    expect(settings).toBeDefined();
    userEvent.click(settings);

    waitFor(() => {
      expect(screen.getByText('Settings content')).toBeInTheDocument();
      expect(container.querySelector(`[data-epo='side-canvas-${meta.version}']`)).toBeInTheDocument();

      expect(setIsHeaderSideCanvasOpenMock).toHaveBeenCalledTimes(1);
      expect(setIsHeaderSideCanvasOpenMock).toHaveBeenCalledWith(false);
      expect(setActiveSideCanvasMock).toHaveBeenCalledTimes(1);

      const closeButton: HTMLElement = screen.getByText('Close');
      expect(closeButton).toBeDefined();
      userEvent.click(closeButton);
      expect(container.getElementsByClassName('drawer')[0]).not.toBeDefined();
    });
  });

  test('should trigger events when shortcuts icon clicked', async () => {
    const { container } = render(<HeaderNextDefault />);
    const shortcuts: HTMLElement = screen.getByLabelText('keyboard shortcut');
    expect(shortcuts).toBeDefined();

    userEvent.click(shortcuts);

    waitFor(() => {
      expect(mockClickShortcuts).toHaveBeenCalled();
      const closeButton: HTMLElement = screen.getByLabelText('Close', { selector: 'span' });
      expect(closeButton).toBeDefined();
      userEvent.click(closeButton);
      expect(container.getElementsByClassName('drawer')[0]).not.toBeDefined();
    });
  });

  test('click on connectivity status, triggers event', async () => {
    render(<HeaderNextDefault />);

    const connectivity: HTMLElement = screen.getByLabelText('connectivity status: whatstatus');
    expect(connectivity).toBeDefined();

    userEvent.click(connectivity);

    waitFor(() => {
      expect(mockClickConnectivityStatus).toHaveBeenCalled();
    });
  });
});
