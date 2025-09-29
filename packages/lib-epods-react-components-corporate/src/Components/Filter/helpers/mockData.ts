export const getMockItems = (type: string) =>
  type === 'multi-level'
    ? [
        {
          id: 1,
          label: 'Item one',
          checked: true,
          subItems: [
            {
              id: 12,
              label: 'sub item 1',
              checked: true,
            },
            {
              id: 13,
              label: 'sub item 2',
              checked: false,
            },
          ],
        },
        { id: 2, label: 'Item two', checked: true },
        { id: 3, label: 'Item three', checked: false },
        { id: 4, label: 'Item four', checked: true },
      ]
    : [
        {
          id: 1,
          label: 'Item one',
          checked: false,
        },
        { id: 2, label: 'Item two', checked: false },
        { id: 3, label: 'Item three', checked: false },
        { id: 4, label: 'Item four', checked: true },
      ];

export const filterRadioItems = [
  {
    id: 1,
    label: 'Item one',
    checked: true,
  },
  { id: 2, label: 'Item two', checked: false },
  { id: 3, label: 'Item three', checked: false },
  { id: 4, label: 'Item four', checked: false },
];
