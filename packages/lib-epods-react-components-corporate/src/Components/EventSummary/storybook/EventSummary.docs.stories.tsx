import React from 'react';
import { EventDate } from '../../EventDate';
import { EVENT_DATE_TYPES, EVENT_DATE_VARIANTS, EventDateProps } from '../../EventDate/types';
import { Link } from '../../Link';
import { eventSummaryArgTypes as argTypes } from './config/argTypes';

type EventSummaryLinkIcon = 'external' | 'arrow';

type EventSummaryLink = {
  text: string;
  href: string;
  icon?: EventSummaryLinkIcon;
  target?: string;
};

type EventSummaryEventDate = Pick<
  EventDateProps,
  'variant' | 'type' | 'month' | 'date' | 'startDate' | 'endDate' | 'startMonth' | 'endMonth'
>;

type EventSummaryProps = {
  eventDate: EventSummaryEventDate;
  time?: string;
  listItems: string[];
  links: EventSummaryLink[];
};

const PATTERN_SOURCE_PATH = 'src/Components/EventSummary/storybook/EventSummary.docs.stories.tsx';

const LINK_ICONS = {
  external: 'open_in_new',
  arrow: 'arrow_forward',
} as const;

const getLinkIcon = (icon?: EventSummaryLinkIcon) => LINK_ICONS[icon ?? 'arrow'];

const DEFAULT_LINK_TEXT = 'This is a list link';

const DEFAULT_LINKS: EventSummaryLink[] = [
  { text: DEFAULT_LINK_TEXT, href: '#', icon: 'external' },
  { text: DEFAULT_LINK_TEXT, href: '#', icon: 'external' },
  { text: DEFAULT_LINK_TEXT, href: '#' },
  { text: DEFAULT_LINK_TEXT, href: '#' },
  { text: DEFAULT_LINK_TEXT, href: '#' },
];

const EventDateGroup = ({ eventDate, time }: Pick<EventSummaryProps, 'eventDate' | 'time'>) => (
  <div className="d-flex flex-column align-items-start flex-shrink-0">
    <EventDate
      variant={eventDate.variant ?? EVENT_DATE_VARIANTS.color}
      type={eventDate.type ?? EVENT_DATE_TYPES.date}
      month={eventDate.month}
      date={eventDate.date}
      startDate={eventDate.startDate}
      endDate={eventDate.endDate}
      startMonth={eventDate.startMonth}
      endMonth={eventDate.endMonth}
    />
    {time ? <p className="display-p mb-0 mt-xs2">{time}</p> : null}
  </div>
);

const ListGroup = ({ listItems }: Pick<EventSummaryProps, 'listItems'>) => (
  <div className="event-summary-list">
    <ul className="display-list m-0 d-flex flex-column gap-xxs p-0" style={{ listStyle: 'none' }}>
      {listItems.map((item, index) => (
        <li key={`${item}-${index}`} className="mb-0">
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const ListLink = ({ text, href, icon, target }: EventSummaryLink) => {
  const isExternal = icon === 'external';

  return (
    <Link
      href={href}
      hasIcon="list"
      icon={getLinkIcon(icon)}
      target={target ?? (isExternal ? '_blank' : undefined)}
      title={isExternal ? `${text} (opens in a new tab)` : text}
      aria-label={isExternal ? `${text} (opens in a new tab)` : text}
    >
      {text}
    </Link>
  );
};

const LinkGroup = ({ links }: Pick<EventSummaryProps, 'links'>) => (
  <div className="event-summary-links d-flex flex-column align-items-start gap-xxs">
    {links.map((link, index) => (
      <ListLink key={`${link.href}-${index}`} {...link} />
    ))}
  </div>
);

const defaultProps: EventSummaryProps = {
  eventDate: {
    variant: EVENT_DATE_VARIANTS.color,
    type: EVENT_DATE_TYPES.date,
    month: 'JUN',
    date: '25',
  },
  time: '13:30 – 14:00 h',
  listItems: Array.from({ length: 6 }, () => 'Unordered list - level 1'),
  links: DEFAULT_LINKS,
};

const secondCaseProps: EventSummaryProps = {
  eventDate: {
    variant: EVENT_DATE_VARIANTS.color,
    type: EVENT_DATE_TYPES.date,
    month: 'JUN',
    date: '25',
  },
  time: '12:30 h - 14:00 h',
  listItems: [
    'Euractiv Media + online',
    'International Press Centre',
    '1 Bd Charlemagne // 2nd floor',
    '1041 Brussels',
  ],
  links: [{ text: 'Data protection and privacy notice', href: '#', icon: 'arrow' }],
};

export default {
  title: 'Information/EventSummary/EventSummary',
  component: EventDate,
  argTypes: argTypes,
  parameters: {
    docs: {
      description: {
        component: `Event summary pattern composed from corporate \`EventDate\`, semantic utility classes, plain \`ul\`/\`li\` markup, and \`Link\` list variants.\n\nPattern source: \`${PATTERN_SOURCE_PATH}\``,
      },
    },
  },
};

const EventSummaryCase = ({ eventDate, time, listItems, links }: EventSummaryProps) => (
  <div className="border border-light rounded bg-light event-summary-container w-100">
    <div className="d-flex flex-column flex-md-row align-items-start event-summary-content">
      <EventDateGroup eventDate={eventDate} time={time} />
      <ListGroup listItems={listItems} />
      {links.length ? <LinkGroup links={links} /> : null}
    </div>
  </div>
);

export const EventSummary = ({ eventDate, time, listItems, links }: EventSummaryProps) => (
  <>
    <style>{`
      .event-summary-container {
        padding: 16px;
      }

      .event-summary-content {
        gap: 24px;
      }

      @media (min-width: 768px) {
        .event-summary-container {
          padding: 24px;
        }

        .event-summary-content {
          gap: 48px;
        }

        .event-summary-list,
        .event-summary-links {
          flex: 1 1 0;
          min-width: 0;
        }
      }
    `}</style>
    <div className="d-flex flex-column gap-m">
      <EventSummaryCase eventDate={eventDate} time={time} listItems={listItems} links={links} />
      <EventSummaryCase {...secondCaseProps} />
    </div>
  </>
);

EventSummary.args = defaultProps;
