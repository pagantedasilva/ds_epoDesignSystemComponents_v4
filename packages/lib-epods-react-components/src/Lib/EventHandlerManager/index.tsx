import React, { useContext } from 'react';
import { EventHandlersContextType, EventNameEnum, EventType, IEventHandlers } from './types';
import sanitizeEvent from './utils/sanitizeEvent';


export const EventHandlerContext = React.createContext<EventHandlersContextType<Element>>({
  eventNames: [],
  emitEvent: (...args) => {}
});

export const useEventHandlerContext = () => {
  const context = useContext(EventHandlerContext);
  return context;
};

const EventHandlerProvider: React.FC<{
  eventHandlers: IEventHandlers<Element, keyof EventNameEnum<Element>>;
  children: React.ReactNode;
}> = ({ eventHandlers, children }) => {

  const eventNames = Object.keys(eventHandlers) as (keyof EventNameEnum)[]

  const emitEvent = <T, E extends keyof EventNameEnum = keyof EventNameEnum>(eventType: keyof EventNameEnum<E>, id: string | number, event: Partial<EventType<T, E>>): void => {

    const handler = eventHandlers[eventType];
    if (handler && typeof handler === 'function') {
      const sanitizedEvent = sanitizeEvent(event)
      handler(sanitizedEvent, id);
    }
  };

  return (
    <EventHandlerContext.Provider value={{ eventNames, emitEvent }}>
      {children}
    </EventHandlerContext.Provider>
  );
};

export default EventHandlerProvider;