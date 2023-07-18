import React from 'react';
import { observer } from 'mobx-react-lite';

// import { MenuItem, SubMenu } from 'react-contextmenu';
// import ContextMenuLabel from '../../ContextMenuLabel';

import { EventItem } from './SessionEvents.types';

import EventMenuItem from './components/EventMenuItem';

interface SessionEventsProps {
  events: EventItem[];
  id: string;
  navigateToDejavuFamily: (familyId: string) => void;
  loaded: boolean;
  alignRight: boolean;
  isActive: boolean;
}

const subMenuClass = 'react-contextmenu--submenu-events';
const subMenuTestId = 'session-tabs-submenu-events';
const menuTestId = `${subMenuTestId}-menu-item`;

const SessionEvents = observer((props: SessionEventsProps) => {
  const { alignRight, events, navigateToDejavuFamily, loaded } = props;
  return (
    <></>
    // <SubMenu
    //   title={<ContextMenuLabel>Session history</ContextMenuLabel>}
    //   className={subMenuClass}
    //   attributes={{ 'data-testid': subMenuTestId }}
    // >
    //   {!loaded || !events ? (
    //     <MenuItem attributes={{ 'data-testid': `${menuTestId}-loading` }}>
    //       <ContextMenuLabel>Loading...</ContextMenuLabel>
    //     </MenuItem>
    //   ) : !events.length ? (
    //     <MenuItem attributes={{ 'data-testid': `${menuTestId}-empty` }}>
    //       <ContextMenuLabel>No events found</ContextMenuLabel>
    //     </MenuItem>
    //   ) : (
    //     events.map((item: EventItem) => (
    //       <EventMenuItem
    //         item={item}
    //         navigateToDejavuFamily={navigateToDejavuFamily}
    //         key={item.id}
    //         alignRight={alignRight}
    //         data-testid={`${menuTestId}-event`}
    //       />
    //     ))
    //   )}
    // </SubMenu>
  );
});
export default SessionEvents;
