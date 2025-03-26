import React from 'react';
import { render, screen } from '@testing-library/react';
import EventHandlerProvider, { useEventHandlerContext } from '../index';
import { IEventHandlers } from '../types';
import { act } from 'react-dom/test-utils';
import sanitizeEvent from '../utils/sanitizeEvent';

const mockEvent = {
  target: document.createElement('div'),
  currentTarget: document.createElement('div'),
  nativeEvent: new MouseEvent('click'),
  isTrusted: true,
  view: window,
  preventDefault: jest.fn(),
  stopPropagation: jest.fn(),
  detail: 0,
};

describe('EventHandlerProvider', () => {
  it('should provide eventNames from eventHandlers', () => {
    const eventHandlers: IEventHandlers<Element, 'onClick' | 'onMouseEnter'> = {
      onClick: jest.fn(),
      onMouseEnter: jest.fn(),
    };

    const TestComponent = () => {
      const { eventNames } = useEventHandlerContext();
      return <div data-testid="event-names">{JSON.stringify(eventNames)}</div>;
    };

    render(
      <EventHandlerProvider eventHandlers={eventHandlers}>
        <TestComponent />
      </EventHandlerProvider>
    );

    expect(screen.getByTestId('event-names').textContent).toBe(JSON.stringify(['onClick', 'onMouseEnter']));
  });

  it('should call emitEvent when event handler exists with sanitized event', () => {
    const mockHandler = jest.fn();
    const eventHandlers: IEventHandlers<Element, 'onClick'> = {
      onClick: mockHandler,
    };

    const TestComponent = () => {
      const { emitEvent } = useEventHandlerContext();
      return (
        <button
          onClick={() => emitEvent('onClick', 'test-id', mockEvent as any)}
          data-testid="button"
        >
          Click me
        </button>
      );
    };

    render(
      <EventHandlerProvider eventHandlers={eventHandlers}>
        <TestComponent />
      </EventHandlerProvider>
    );

    act(() => {
      screen.getByTestId('button').click();
    });

    expect(mockHandler).toHaveBeenCalledTimes(1);
    
    // call with sanitized event
    expect(mockHandler).toHaveBeenCalledWith({
      isTrusted: true,
      detail: 0
      }, 'test-id');
  });

  it('should not throw error when emitEvent is called with missing handler', () => {
    const eventHandlers: IEventHandlers<Element, 'onClick'> = {
      onClick: undefined, // no handler
    };

    const TestComponent = () => {
      const { emitEvent } = useEventHandlerContext();
      return (
        <button
          onClick={() => emitEvent('onClick', 'test-id', new MouseEvent('click') as any)}
          data-testid="button"
        >
          Click me
        </button>
      );
    };

    render(
      <EventHandlerProvider eventHandlers={eventHandlers}>
        <TestComponent />
      </EventHandlerProvider>
    );

    act(() => {
      screen.getByTestId('button').click();
    });

    // shoulden't be errors, nothing happening
    expect(true).toBeTruthy();
  });

  it('should return an empty array for eventNames when no handlers are provided', () => {
    const eventHandlers: IEventHandlers<Element, never> = {};

    const TestComponent = () => {
      const { eventNames } = useEventHandlerContext();
      return <div data-testid="event-names">{JSON.stringify(eventNames)}</div>;
    };

    render(
      <EventHandlerProvider eventHandlers={eventHandlers}>
        <TestComponent />
      </EventHandlerProvider>
    );

    expect(screen.getByTestId('event-names').textContent).toBe(JSON.stringify([]));
  });
});