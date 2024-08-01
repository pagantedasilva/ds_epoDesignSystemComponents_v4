import moment from 'moment/moment';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from '@epo/epods-react-components/lib/Components/Link';
import { RoleIndicator } from '@epo/epods-react-components/lib/Components/Role-indicator';
import { H4 } from '@epo/epods-react-components/lib/Components/Typography';
import PreviousAction from '../PreviousActions';
import { ExtendedHistoryEvent } from '../types';
import { getUserRole, injectData } from '../utils';
import {
  Comment,
  EventDate,
  HistoryItemGridWrapper,
  HistoryItemWrapper,
  TopContainer,
  TopLeft,
  TopRight,
} from './HistoryItemWrapper';

export default function HistoryItem({
  creationTime,
  viewed,
  comment,
  author,
  isCurrentUser,
  dissenting,
  action,
  taskKey,
  actionStatusDetails,
  customActionComponents,
  actionData,
  enhancedHistoryBody,
  enhancedHistoryBodyProps,
  numberOfLinesForComment,
}: ExtendedHistoryEvent) {
  const contentRef = useRef<HTMLSpanElement>(null);
  const [showMore, setShowMore] = useState(false);
  const [showLink, setShowLink] = useState(false);

  //TODO: Check with PWB UX if we still show the blue dot on the item...
  const eventDate = moment(creationTime).format('DD.MM.YYYY');
  const name = `${author?.firstName || ''} ${author?.lastName || ''}`;
  const SHOW_MORE = 'Show more';
  const SHOW_LESS = 'Show less';

  useEffect(() => {
    const checkContentOverflow = () => {
      if (contentRef.current) {
        const { clientHeight, scrollHeight } = contentRef.current;
        setShowLink(scrollHeight > clientHeight);
      }
    };

    checkContentOverflow();
    window.addEventListener('resize', checkContentOverflow);
    return () => {
      window.removeEventListener('resize', checkContentOverflow);
    };
  }, []);

  return (
    <HistoryItemWrapper tabIndex={0} className="mt-xs eporolename-history-list" data-qa="history-item">
      <TopContainer>
        <TopLeft>
          <RoleIndicator
            size="mini"
            className="w-auto mr-s history-action-role-indicator"
            onlyAvatar
            name={name}
            code={author && author.role ? getUserRole(author.role) : 'NA'}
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
        {comment && (
          <Comment ref={contentRef} isExpanded={showMore} numberOfLines={numberOfLinesForComment}>
            {comment}
          </Comment>
        )}
        {showLink && (
          <Link
            as="button"
            data-qa="show-more"
            className="w-fitcontent mt-s mb-s"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? SHOW_LESS : SHOW_MORE}
          </Link>
        )}
        {enhancedHistoryBodyProps &&
          React.isValidElement(enhancedHistoryBody) &&
          injectData(enhancedHistoryBody, enhancedHistoryBodyProps)}
      </HistoryItemGridWrapper>
    </HistoryItemWrapper>
  );
}
