export const argTypes = {
  data: {
    description: 'Initial data displayed on the CKEditor',
    table: {
      type: {
        summary: 'ReactNode',
      },
    },
    control: {
      type: 'text',
    },
  },
  // -----------------------------------
  onReady: { table: { disable: true } },
  onChange: { table: { disable: true } },
  onFocus: { table: { disable: true } },
  onBlur: { table: { disable: true } },
  onError: { table: { disable: true } },
  editorConfiguration: { table: { disable: true } },
  // -----------------------------------
  story: { table: { disable: true } },
  id: { table: { disable: true } },
  inputRef: { table: { disable: true } },
  key: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  name: { table: { disable: true } },
  tabIndex: { table: { disable: true } },
  'input-props': { table: { disable: true } },
  maxHeight: { table: { disable: true } },
};
