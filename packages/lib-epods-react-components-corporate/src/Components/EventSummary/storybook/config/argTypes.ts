export const eventSummaryArgTypes = {
  eventDate: {
    description: 'Props passed to the corporate `EventDate` component (month, date, variant, type, etc.).',
    table: { category: 'Event date' },
    control: { type: 'object' },
  },
  time: {
    description: 'Optional time range shown below the calendar (e.g. `13:30 – 14:00 h`).',
    table: { category: 'Event date' },
    control: { type: 'text' },
  },
  listItems: {
    description: 'Copy for each unordered list item.',
    table: { category: 'Content' },
    control: { type: 'object' },
  },
  links: {
    description:
      'Footer links rendered with the corporate `Link` component. Use `"external"` or `"arrow"` for list-style icons.',
    table: {
      category: 'Links',
      type: {
        summary: 'EventSummaryLink[]',
        detail: '{ text: string; href: string; icon?: "external" | "arrow"; target?: string }',
      },
    },
    control: { type: 'object' },
  },
};
