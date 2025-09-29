export const argTypes = {
  id: { table: { disable: true } },
  className: { table: { disable: true } },
  template: {
    table: { category: 'Layout properties' },
    control: {
      type: 'select',
      options: [
        // 'Label',
        'LabelBorder',
        'GoTo',
        'GoToBorder',
        'GoToLabel',
        'GoToLabelBorder',
        'ButtonsItemsGoTo',
        'ButtonsItemsGoToBorder',
        'ItemsLabel',
        'ItemsLabelBorder',
      ],
    },
    defaultValue: 'LabelBorder',
  },
  rowsPerPageOptions: {
    table: { category: 'Properties', type: { summary: 'Array' } },
    defaultValue: [10, 20, 30],
    description: 'Controls the amount of rows displayed per page.',
    control: {
      type: 'object',
    },
  },
  totalRecords: { table: { category: 'Properties' }, defaultValue: 120 },
  rows: { table: { category: 'Properties', readonly: true }, defaultValue: 10 },
  first: { table: { disable: true } },
  page: { table: { disable: true } },
  onPageChange: { table: { disable: true } },
  setCurrentPage: { table: { disable: true } },
  setCustomFirst: { table: { disable: true } },
  story: { table: { disable: true } },
};
