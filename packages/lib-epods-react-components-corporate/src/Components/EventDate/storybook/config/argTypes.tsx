export const baseArgTypes = {
  variant: {
    control: { type: 'select' },
    options: ['simple', 'color'],
    description: 'Visual variants of the component',
    defaultValue: 'simple',
    table: { category: 'Appearance', defaultValue: { summary: 'simple' }, type: { summary: "'simple' | 'color'" } },
  },
  type: {
    control: { type: 'select' },
    options: ['date', 'date-range', 'month-range'],
    description: 'Type of dates to display',
    defaultValue: 'date',
    table: {
      category: 'Appearance',
      defaultValue: { summary: 'date' },
      type: { summary: "'date' | 'date-range' | 'month-range'" },
    },
  },
  month: {
    control: { type: 'text' },
    description: 'Month for single date display',
    table: { category: 'Single Date', type: { summary: 'String' } },
  },
  date: {
    control: { type: 'text' },
    description: 'Date for single date display',
    table: { category: 'Single Date', type: { summary: 'String' } },
  },
  startMonth: {
    control: { type: 'text' },
    description: 'Start month for range displays',
    table: { category: 'Range Dates', type: { summary: 'String' } },
  },
  endMonth: {
    control: { type: 'text' },
    description: 'End month for range displays',
    table: { category: 'Range Dates', type: { summary: 'String' } },
  },
  startDate: {
    control: { type: 'text' },
    description: 'Start date for ranges',
    table: { category: 'Range Dates', type: { summary: 'String' } },
  },
  endDate: {
    control: { type: 'text' },
    description: 'End date for ranges',
    table: { category: 'Range Dates', type: { summary: 'String' } },
  },
};
