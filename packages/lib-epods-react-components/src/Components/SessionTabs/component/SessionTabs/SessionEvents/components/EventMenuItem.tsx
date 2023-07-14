import React, { useContext } from 'react';
import MainStoreContext from 'modules/Main/MainStoreContext';
import { EventItem, SessionEventTypes } from '../SessionEvents.types';

import MarkerLabel from './MarkerLabel';
import DocumentMenuItem from './DocumentMenuItem';
import PositionedMenuItem from './PositionedMenuItem';

interface EventMenuItemProps {
  item: EventItem;
  navigateToDejavuFamily: (familyId: string) => void;
  alignRight: boolean;
  'data-testid': string;
}

const EventMenuItem = (props: EventMenuItemProps) => {
  const { alignRight, item, navigateToDejavuFamily, 'data-testid': testId } = props;
  const context = useContext(MainStoreContext);
  const key = item.id;
  const content = JSON.parse(item.content);
  switch (item.type) {
    case SessionEventTypes.DOCUMENT_VIEW:
      return (
        <DocumentMenuItem
          item={item}
          key={key}
          onClick={navigateToDejavuFamily}
          data-testid={testId}
        />
      );
    case SessionEventTypes.SEARCHTYPE_SIMILARITY:
      let numLabel = '';
      if (content.applicationNumber) {
        numLabel = 'Application';
      } else if (content.publicationNumber) {
        numLabel = content.publicationNumber;
      }
      return (
        <PositionedMenuItem
          item={item}
          key={key}
          label={numLabel}
          alignRight={alignRight}
          searchType={content.searchType}
          data-testid={testId}
        />
      );
    case SessionEventTypes.SEARCHTYPE_MARKER:
    case SessionEventTypes.SEARCHTYPE_FIGURE:
    case SessionEventTypes.SEARCHTYPE_DRAWER:
    case SessionEventTypes.SEARCHTYPE_COMBI:
    case SessionEventTypes.SEARCHTYPE_ENHANCED_COMBI:
    case SessionEventTypes.SEARCHTYPE_DDOC:
    case SessionEventTypes.SEARCHTYPE_SELECTION:
      let label = <MarkerLabel markers={content.markers} data-testid={testId} />;
      if (item.type === SessionEventTypes.SEARCHTYPE_DRAWER) {
        label = context.drawersStore.getDrawerById(content.drawerId)?.name ?? '';
      } else if (
        item.type === SessionEventTypes.SEARCHTYPE_COMBI ||
        item.type === SessionEventTypes.SEARCHTYPE_ENHANCED_COMBI ||
        item.type === SessionEventTypes.SEARCHTYPE_DDOC
      ) {
        label = content.publicationNumber ?? '';
      }
      return (
        <PositionedMenuItem
          item={item}
          key={key}
          label={label}
          alignRight={alignRight}
          searchType={content.searchType}
          data-testid={testId}
        />
      );
    default:
      return null;
  }
};

export default EventMenuItem;
