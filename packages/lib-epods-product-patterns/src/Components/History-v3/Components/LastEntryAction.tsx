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
      <div className={css({ display: 'flex', flexWrap: 'no-wrap', alignItems: 'center' })}>
        <H5
          className={`${css({
            marginLeft: '0 !important',
            marginTop: '0 !important',
            marginBottom: '0 !important',
            marginRight: 'var(--epods--space-inset-s2) !important',
            fontWeight: '600 !important',
            color: 'var(--epdos--history-activity-label-color-text)',
            whiteSpace: 'nowrap',
          })}`}
        >
          Last activity:
        </H5>
        <PreviousAction
          action={latestEntry.action}
          taskKey={latestEntry.taskKey}
          dissenting={latestEntry.dissenting}
          actionStatusDetails={actionStatusDetails}
          customActionComponents={customActionComponents}
          actionData={latestEntry.actionData}
        />
      </div>
      <EventDate
        data-qa="last-entry-history-date"
        className={`${css({
          marginBottom: '0 !important',
          marginLeft: 'var(--epods--space-inset-s) !important',
          marginTop: '0 !important',
          marginRight: '0 !important',
          alignSelf: 'center',
        })}`}
      >
        {eventDate}
      </EventDate>
    </>
  );
};

export default LastEntryAction;
