import React from 'react';
import { HistoryEvent } from '../types';
import PreviousAction from '../PreviousActions';
import moment from 'moment';
import { EventDate } from './HistoryItemWrapper';
import { H5 } from '@epo/epods-react-components/lib/Components/Typography';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';

interface Props {
  entries: HistoryEvent[];
  actionStatusDetails: any;
  customActionComponents: any;
}

const LastEntryAction: React.FC<Props> = ({ entries, actionStatusDetails, customActionComponents }) => {
  const [css]: any = useStyletron();

  if (entries.length <= 0) {
    return null;
  }

  const latestEntry = entries.reduce((a, b) => {
    return new Date(a.creationTime) > new Date(b.creationTime) ? a : b;
  });
  const eventDate = moment(latestEntry?.creationTime).format('DD.MM.YYYY');

  return (
    <>
      <H5
        className={`${css({
          margin: 'auto !important',
          fontWeight: '600 !important',
          color: 'var(--epdos--history-activity-label-color-text)',
        })}`}
      >
        Last activity: &nbsp;
      </H5>
      <PreviousAction
        action={latestEntry.action}
        taskKey={latestEntry.taskKey}
        dissenting={latestEntry.dissenting}
        actionStatusDetails={actionStatusDetails}
        customActionComponents={customActionComponents}
        actionData={latestEntry.actionData}
      />
      <EventDate
        data-qa="last-entry-history-date"
        className={`${css({
          margin: 'auto auto auto var(--epods--space-inset-s)',
        })}`}
      >
        {eventDate}
      </EventDate>
    </>
  );
};

export default LastEntryAction;
