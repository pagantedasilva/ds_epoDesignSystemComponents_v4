import moment from 'moment/moment';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { focusRingNoGap } from '@epo/epods-react-components/lib/Themes/base/focusRing';
import { Card } from '@epo/epods-react-components/lib/Components/Card';
import { Link } from '@epo/epods-react-components/lib/Components/Link';
import { RoleIndicator } from '@epo/epods-react-components/lib/Components/Role-indicator';
import { H4 } from '@epo/epods-react-components/lib/Components/Typography';
import PreviousAction from '../PreviousActions';
import { HistoryEvent } from '../types';
import { injectData } from '../utils';
import {
  BlueDot,
  BottomContainer,
  BottomRight,
  Comment,
  EventDate,
  NoComments,
  HistoryItemGridWrapper,
  HistoryItemWrapper,
  TopContainer,
  TopLeft,
  TopRight,
} from './HistoryItemWrapper';

export default function HistoryItem({
  role,
  date,
  note,
  name,
  mode,
  isCurrentUser,
  viewed,
  dissenting,
  action,
  taskKey,
  actionStatusDetails,
  customActionComponents,
  actionData,
  enhancedHistoryBody,
  enhancedHistoryBodyProps,
}: HistoryEvent) {
  const ref = React.createRef<HTMLSpanElement>();
  const [showMore, setShowMore] = React.useState(false);
  const [showLink, setShowLink] = React.useState(false);
  const [css]: any = useStyletron();
  const eventDate = moment(date).format('DD.MM.YYYY');
  const created = new Date(date);
  const showBlue = created > viewed;
  const SHOW_MORE = 'Show more';
  const SHOW_LESS = 'Show less';

  const CheckIfNoteIsNull = (note: string): any => {
    const searchNulls = note.replace('null;', '');
    switch (note) {
      case null:
        return '';
      case 'null':
        return ' ';
      case note:
        if (searchNulls) {
          return searchNulls;
        }
    }
  };

  React.useLayoutEffect(() => {
    if (!showLink && ref.current && ref.current.clientHeight > 45) {
      setShowLink(true);
      setShowMore(true);
    }
  }, [ref, showLink]);

  return mode === 'grid' ? (
    <Card
      tabIndex={0}
      className={'m-xs ' + css({ ':focus-visible': focusRingNoGap })}
      hideSeparator
      header={
        <TopContainer>
          <TopLeft>
            {showBlue && <BlueDot />}
            <RoleIndicator
              size="mini"
              className="w-auto mr-s"
              onlyAvatar
              name={name}
              code={role}
              outlined={!isCurrentUser}
              nameTooltipPlacement="right"
              tooltipPlacement="right"
            />
            <H4 className="mt-auto mb-auto mr-s text-bold" data-qa="history-label" style={{ fontWeight: '600' }}>
              {name}
            </H4>
          </TopLeft>
        </TopContainer>
      }
      overrides={{
        Body: {
          style: { paddingTop: 0 },
        },
      }}
    >
      <HistoryItemGridWrapper>
        {note ? (
          <Comment ref={ref} ellipsis={showMore} gridItem={true}>
            {CheckIfNoteIsNull(note)}
          </Comment>
        ) : (
          <NoComments>- No Comments -</NoComments>
        )}
        {showLink && (
          <Link
            as="button"
            data-qa="show-more"
            className="w-fitcontent mt-s mb-s"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? SHOW_MORE : SHOW_LESS}
          </Link>
        )}
        <BottomContainer isGridItem>
          <PreviousAction
            action={action}
            taskKey={taskKey}
            dissenting={dissenting}
            actionStatusDetails={actionStatusDetails}
            customActionComponents={customActionComponents}
            actionData={actionData}
            grid
          />
          <BottomRight className="ml-s">
            <EventDate data-qa="history-date">{eventDate}</EventDate>
          </BottomRight>
        </BottomContainer>
      </HistoryItemGridWrapper>
    </Card>
  ) : (
    <HistoryItemWrapper
      tabIndex={0}
      className={`mt-xs eporolename-history-list ${css({ marginRight: '3px', marginLeft: '3px' })}`}
    >
      <TopContainer>
        <TopLeft>
          <RoleIndicator
            size="mini"
            className="w-auto mr-s"
            onlyAvatar
            name={name}
            code={role}
            outlined={!isCurrentUser}
            tooltipPlacement="left"
          />
          <H4
            className="mt-auto mb-auto mr-s text-bold"
            style={{
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              fontWeight: '600',
            }}
            data-qa="history-label"
          >
            {name}
          </H4>
        </TopLeft>
        <TopRight>
          <PreviousAction
            action={action}
            taskKey={taskKey}
            dissenting={dissenting}
            actionStatusDetails={actionStatusDetails}
            customActionComponents={customActionComponents}
            actionData={actionData}
          />
          <EventDate data-qa="history-date" className="ml-s">
            {eventDate}
          </EventDate>
        </TopRight>
      </TopContainer>

      <HistoryItemGridWrapper>
        {note && (
          <Comment ref={ref} ellipsis={showMore} gridItem={true} className={css({ marginTop: '8px' })}>
            {CheckIfNoteIsNull(note)}
          </Comment>
        )}
        {showLink && (
          <Link
            as="button"
            data-qa="show-more"
            className="w-fitcontent mt-s mb-s"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? SHOW_MORE : SHOW_LESS}
          </Link>
        )}
        {enhancedHistoryBodyProps &&
          React.isValidElement(enhancedHistoryBody) &&
          injectData(enhancedHistoryBody, enhancedHistoryBodyProps)}
      </HistoryItemGridWrapper>
    </HistoryItemWrapper>
  );
}
