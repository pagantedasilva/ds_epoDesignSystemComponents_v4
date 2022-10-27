import * as React from 'react';
import moment from 'moment/moment';
import { TimelineEvent } from './types';

import {
  TimelineItemWrapper,
  TopContainer,
  BottomContainer,
  TopLeft,
  TopRight,
  BottomRight,
  Comment,
  Name,
  EventDate,
  NoComments,
  TimelineItemGridWrapper,
  BlueDot,
} from './TimelineItemWrapper';
import PreviousAction from './PreviousActions';

import { Link } from '../../Components/Link';
import { Card } from '../../Components/Card';
import { RoleIndicator } from '../../Components/Role-indicator';
import { H5 } from '../../Components/Typography';

export default function TimelineItem({
  role,
  date,
  note,
  name,
  icon,
  type,
  mode,
  sort = 'asc',
  status,
  colour,
  latest,
  viewed,
  dissenting,
  action,
  taskKey,
}: TimelineEvent) {
  const ref = React.createRef<HTMLSpanElement>();
  const [showMore, setShowMore] = React.useState(false);
  const [showLink, setShowLink] = React.useState(false);
  const eventDate = moment(date).format('DD.MM.YYYY');
  const created = new Date(date);
  const showBlue = created > viewed;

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
  }, [ref]);

  // TODO: To remove after integration with backend service
  // const CodeItem = (
  //   <CodeCircle status={status} code={role} icon={role ? null : 'person'} />
  // );
  // const NameItem = <Name data-qa="timeline-label">{name}</Name>;
  // const DateItem = <EventDate data-qa="timeline-date">{eventDate}</EventDate>;

  return mode === 'grid' ? (
    <Card 
      className="m-xs" 
      hideSeparator
      header={
        <TopContainer>
          <TopLeft>
            { showBlue && <BlueDot />}
            <RoleIndicator size="mini" className="w-auto mr-s" onlyAvatar name={name} code={role}/>
            <H5 className="mt-auto mb-auto mr-s text-bold" data-qa="timeline-label">{name}</H5>
          </TopLeft>
        </TopContainer>}
      >
      <TimelineItemGridWrapper>
        {note ? (
          <>
            <Comment ref={ref} ellipsis={showMore} gridItem={true}>
              {CheckIfNoteIsNull(note)}
            </Comment>
            {showLink && (
              <Link as="button" className="w-fit-content mt-s mb-s" onClick={() => setShowMore(!showMore)}>
                {showMore ? 'Show more' : 'Show less'}
              </Link>
            )}
          </>
        ) : (
          <NoComments>- No Comments -</NoComments>
        )}
        <BottomContainer isGridItem>
          <PreviousAction action={action} taskKey={taskKey} grid />
          <BottomRight className="ml-s">
            <EventDate data-qa="timeline-date">{eventDate}</EventDate>
          </BottomRight>
        </BottomContainer>
      </TimelineItemGridWrapper>
    </Card>
  ) : (
    <TimelineItemWrapper>
      <TopContainer>
        <TopLeft>
          <RoleIndicator size="mini" className="w-auto mr-s" onlyAvatar name="Maierean Florinel" code="1E"/>
          <H5 className="mt-auto mb-auto mr-s text-bold" style={{
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }} data-qa="timeline-label">{name}</H5>
        </TopLeft>
        <TopRight>
        <PreviousAction action={action} taskKey={taskKey} />
          <EventDate data-qa="timeline-date" className="ml-s">{eventDate}</EventDate>
        </TopRight>
      </TopContainer>
      {note && <Comment style={{ marginTop: '8px' }}>{CheckIfNoteIsNull(note)}</Comment>}
    </TimelineItemWrapper>
  );
}
