
import React, { useMemo } from 'react';
import { CardEventNameEnum, CARD_EVENT_NAMES } from '../types';
import { useEventHandlerContext } from '../../../Lib/EventHandlerManager';
import { emitEventType } from 'src/Lib/EventHandlerManager/types';

const setCardEventProps = (
  eventNames: (keyof CardEventNameEnum)[],
  id: string,
  emitEvent: emitEventType<Element, keyof CardEventNameEnum<HTMLAnchorElement>>
) => {
  return Object.fromEntries(
    eventNames.map((name: keyof CardEventNameEnum) => {
      return [
        name,
        (event) => emitEvent(name, id, event)
      ];
    })
  );
};

// generate dynamic event handlers for all app cards
export const useCardEventHandlerContext = (
  appIdList: string[]
) => {
    const { emitEvent, eventNames } = useEventHandlerContext();

    const filteredEvents = eventNames
      .filter((name): name is keyof CardEventNameEnum => CARD_EVENT_NAMES.includes(name as keyof CardEventNameEnum))
      .filter((name) => name !== 'onKeyDown');

    const cardEventHandlerMap = useMemo(() => {
      const eventHandlerMap: Record<string, ReturnType<typeof setCardEventProps>> = {};
      appIdList.forEach((id) => {
        eventHandlerMap[id] = setCardEventProps(filteredEvents, id, emitEvent);
      });
      
      return eventHandlerMap;
    }, [appIdList, emitEvent, eventNames]);

    return { cardEventHandlerMap, emitEvent, eventNames };
};
