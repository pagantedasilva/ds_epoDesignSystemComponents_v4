export const chipsOverrides = () => ({
  TabList: {
    props: {
      'data-baseweb': 'chip-list',
      'role': 'tablist'
    },
    style: () => ({
      height: 'var(--epods--tabs-list-height)',
      display: 'flex',
      alignItems: 'center',
    }),
  },
  TabBorder: {
    style: () => ({ opacity: '0' }),
  },
  TabHighlight: {
    style: () => ({ opacity: '0' }),
  },
});
