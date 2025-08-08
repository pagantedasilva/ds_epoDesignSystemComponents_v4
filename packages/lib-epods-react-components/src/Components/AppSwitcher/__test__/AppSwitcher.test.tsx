import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { View as AppSwitcher } from '../view';
import { ProjectData } from '../types';
import '@testing-library/jest-dom';
import { EventHandlerContext } from '../../../Lib/EventHandlerManager';
import { AppCard } from '../components/AppCard';
import { useCardEventHandlerContext } from '../hooks/useCardEventHandlerContext';

jest.mock('../hooks/useCardEventHandlerContext', () => ({
  useCardEventHandlerContext: jest.fn(),
}));

describe('App Switcher', () => {
  const mockEmitEvent = jest.fn();
  const contextValue = {
    emitEvent: mockEmitEvent,
    eventTypes: ['onClick', 'onTouchStart', 'onKeyDown'],
  };

  const mockEventHandlers = {
    onClick: jest.fn(),
    onKeyDown: jest.fn(),
    onTouchStart: jest.fn(),
  };

  const testApps: ProjectData[] = [
    { id: 1, label: 'App 1', icon: 'TemporaryLogo', iconSource: 'ICON', url: 'https://app1.com' },
    { id: 2, label: 'App 2', icon: 'IntranetLogo', iconSource: 'SVG', url: 'https://app2.com', target: 'self' },
    {
      id: 3,
      label: 'App 3',
      icon: 'IntranetLogo',
      iconSource: 'SVG',
      url: 'https://app3.com',
      useExternalNavigation: true,
    },
  ];

  const mockEventMap = new Map();
  testApps.forEach((app) => mockEventMap.set(app.id, mockEventHandlers));

  const mockEventHandlerContext = {
    cardEventHandlerMap: mockEventMap,
    emitEvent: mockEmitEvent,
    eventNames: ['onClick', 'onTouchStart', 'onKeyDown'],
  };

  describe('view Component', () => {
    const mockProps = { isDraggable: false, applications: [] };

    beforeEach(() => {
      (useCardEventHandlerContext as jest.Mock).mockReturnValue(mockEventHandlerContext);
    });

    const renderWithProvider = (props) => {
      return render(
        <EventHandlerContext.Provider value={contextValue as any}>
          <AppSwitcher {...props} />
        </EventHandlerContext.Provider>
      );
    };

    afterEach(() => {
      jest.clearAllMocks();
      localStorage.clear();
    });

    test('should render draggable/non-draggable component depending on isDraggable prop value', async () => {
      const { rerender } = render(<AppSwitcher isDraggable={false} />);
      expect(screen.getByTestId('epo-appSwitcher-non-drag')).toBeInTheDocument();

      rerender(<AppSwitcher isDraggable={true} />);
      expect(screen.getByTestId('epo-appSwitcher-drag')).toBeInTheDocument();
    });

    test('should render project cards based on provided applications', () => {
      renderWithProvider({ ...mockProps, applications: testApps });
      expect(screen.getByText('App 1')).toBeInTheDocument();
      expect(screen.getByText('App 2')).toBeInTheDocument();
    });

    test('should load projects from localStorage if persistency is enabled', () => {
      const storedApps = JSON.stringify([testApps[0]]);
      localStorage.setItem('ds-app-switcher', storedApps);

      renderWithProvider({ ...mockProps, hasLocalStoragePersistency: true });
      expect(screen.getByText('App 1')).toBeInTheDocument();
    });

    test('should call onStateChange when state changes', () => {
      const mockOnStateChange = jest.fn();
      renderWithProvider({ ...mockProps, isDraggable: true, applications: testApps, onStateChange: mockOnStateChange });
      fireEvent.mouseDown(screen.getByText('App 1'));
      expect(mockOnStateChange).toHaveBeenCalled();
    });

    test('should render SVG icon when iconSource is SVG', () => {
      const mockSrc = 'intranet-logo-src';
      renderWithProvider({
        ...mockProps,
        isDraggable: false,
        applications: testApps,
        iconography: { IntranetLogo: mockSrc },
      });
      const icon = screen.getByRole('img', { name: 'App 2 icon' });
      expect(icon).toHaveAttribute('src', expect.stringContaining(mockSrc));
    });

    test('should use temporary_icon when icon is missing', () => {
      const appsWithoutIcon: ProjectData[] = [
        { id: 1, label: 'App', icon: 'non-existing-icon', iconSource: 'ICON', url: '' },
      ];

      renderWithProvider({ ...mockProps, applications: appsWithoutIcon });
      const fallbackIcon = screen.getByTestId('epods-switcher-logo-icon');
      expect(fallbackIcon).toBeInTheDocument();
      expect(fallbackIcon).toHaveClass('icon-temporary_icon');
    });

    test('should apply custom localStorage key when provided', () => {
      const customKey = 'custom-switcher-key';
      localStorage.setItem(customKey, JSON.stringify(testApps));

      renderWithProvider({ ...mockProps, hasLocalStoragePersistency: true, localStorageKey: customKey });
      expect(screen.getByText('App 1')).toBeInTheDocument();
    });
  });

  describe('AppCard Component', () => {
    const testProject = testApps[0];

    beforeEach(() => {
      window.open = jest.fn();
    });

    const renderWithProvider = (app = testProject, props = {}) => {
      return render(
        <AppCard
          project={app}
          icon={<span>🔗</span>}
          cardEventHandlers={mockEventHandlerContext.cardEventHandlerMap.get(app.id)}
          emitEvent={mockEventHandlerContext.emitEvent}
          {...props}
        />
      );
    };

    afterEach(() => {
      jest.clearAllMocks();
    });

    test('should render the component with correct label and icon', () => {
      renderWithProvider();
      expect(screen.getByText(testProject.label)).toBeInTheDocument();
      expect(screen.getByText('🔗')).toBeInTheDocument();
    });

    test('should emit onClick event when clicked', async () => {
      renderWithProvider();
      const link = screen.getByRole('link');
      expect(link.getAttribute('target')).toBe('_blank');
      fireEvent.click(link);
      expect(mockEmitEvent).toHaveBeenCalledWith('onClick', String(testProject.id), expect.any(Object));
    });

    test('should emit onTouchStart event on touch start', () => {
      renderWithProvider();
      const link = screen.getByRole('link');
      fireEvent.touchStart(link);
      expect(mockEventHandlers.onTouchStart).toHaveBeenCalled();
    });

    test('should emit onKeyDown event on key down', () => {
      renderWithProvider();
      const link = screen.getByRole('link');
      fireEvent.keyDown(link, { key: 'a' });
      expect(mockEmitEvent).toHaveBeenCalledWith('onKeyDown', String(testProject.id), expect.any(Object));
    });

    test('should open URL in a new tab and emit onKeyDown event when Enter key is pressed', () => {
      renderWithProvider();
      const link = screen.getByRole('link');
      fireEvent.keyDown(link, { key: 'Enter' });
      expect(window.open).toHaveBeenCalledWith(testProject.url, '_blank');
      expect(mockEmitEvent).toHaveBeenCalledWith('onKeyDown', String(testProject.id), expect.any(Object));
    });

    test('should open URL in the same tab if target is self', async () => {
      const app = testApps[1];
      renderWithProvider(app);
      const link = screen.getByRole('link');
      expect(link.getAttribute('target')).toBe('_self');

      fireEvent.keyDown(link, { key: 'Enter' });
      expect(window.open).toHaveBeenCalledWith(app.url, '_self');
    });

    test('should not open URL and emit onClick event on link click if project useExternalNavigation is true', async () => {
      const app = testApps[2];
      renderWithProvider(app);
      const link = screen.getByRole('link');
      fireEvent.click(link);
      expect(window.open).not.toHaveBeenCalled();
      expect(mockEmitEvent).toHaveBeenCalledWith('onClick', String(app.id), expect.any(Object));
    });

    test('should not open URL in a new tab and emit onKeyDown event when Enter key is pressed and project useExternalNavigation is true', () => {
      const app = testApps[2];
      renderWithProvider(app);
      const link = screen.getByRole('link');
      fireEvent.keyDown(link, { key: 'Enter' });
      expect(window.open).not.toHaveBeenCalled();
      expect(mockEmitEvent).toHaveBeenCalledWith('onKeyDown', String(app.id), expect.any(Object));
    });

    test('should render with correct data attribute', () => {
      renderWithProvider();
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('data-epods-projectid', String(testProject.id));
    });

    test('should applie focus ring styles on focus', () => {
      renderWithProvider();
      const link = screen.getByRole('link');
      link.focus();
      expect(document.activeElement).toBe(link);
    });
  });
});
