import moment from 'moment/moment';
import React from 'react';
import { RoleIndicator } from '@epo/epods-react-components/lib/Components/Role-indicator';
import { H4 } from '@epo/epods-react-components/lib/Components/Typography';
import PreviousAction from '../PreviousActions';
import { HistoryEvent } from '../types';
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
import { LinkifyText } from './LinkifyText';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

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
  customRoleComponents,
  roleAllocationData,
  roleAllocationKey,
  enhancedHistoryBody,
  enhancedHistoryBodyProps,
  isGeneratedBySystem,
}: HistoryEvent) {
  const eventDate = moment(creationTime).format('DD.MM.YYYY');
  const roleIdentifier = isGeneratedBySystem
    ? '[System message: Information]'
    : `${author?.firstName || ''} ${author?.lastName || ''}`;

  const generateCustomRoleComponents = () => {
    return (
      customRoleComponents &&
      roleAllocationKey &&
      roleAllocationData &&
      injectData(customRoleComponents[roleAllocationKey], roleAllocationData)
    );
  };

  const generateRoleIndicatior = () => {
    return (
      <>
        {!isGeneratedBySystem ? (
          <RoleIndicator
            size="mini"
            className="w-auto mr-s history-action-role-indicator"
            onlyAvatar
            name={roleIdentifier}
            code={author && author.role ? getUserRole(author.role) : 'NA'}
            outlined={!isCurrentUser}
            tooltipPlacement="left"
          />
        ) : (
          <MIcon
            icon="info_outline"
            size="var(--epods--icon-medium-2)"
            style={{
              color: 'var(--epods--color-bg-avatar)',
              marginRight: 'var(--epods--space-inset-xs2)',
              marginTop: '1px',
            }}
          />
        )}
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
          {roleIdentifier}
        </H4>
      </>
    );
  };

  return (
    <HistoryItemWrapper className="eporolename-history-list" data-qa="history-item">
      <TopContainer>
        <TopLeft>{generateCustomRoleComponents() ?? generateRoleIndicatior()}</TopLeft>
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
          <Comment>
            <LinkifyText text={comment} />
          </Comment>
        )}
        {enhancedHistoryBodyProps &&
          React.isValidElement(enhancedHistoryBody) &&
          injectData(enhancedHistoryBody, enhancedHistoryBodyProps)}
      </HistoryItemGridWrapper>
    </HistoryItemWrapper>
  );
}
