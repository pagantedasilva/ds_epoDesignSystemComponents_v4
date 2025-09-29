export const argTypes = {
  id: { table: { disable: true } },
  className: { table: { disable: true } },
  totalRecords: { table: { category: 'Properties' }, defaultValue: 300 },
  rows: { table: { category: 'Properties', readonly: true }, defaultValue: 10 },
  first: { table: { disable: true } },
  page: { table: { disable: true } },
  onPageChange: { table: { disable: true } },
  setCurrentPage: { table: { disable: true } },
  setCustomFirst: { table: { disable: true } },
  story: { table: { disable: true } },
};
