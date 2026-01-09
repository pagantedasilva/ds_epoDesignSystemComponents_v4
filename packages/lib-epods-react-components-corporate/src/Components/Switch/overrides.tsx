export const toggleOverrides = (labelPlacement: 'left' | 'right') => ({
  ToggleTrack: {
    style: () =>
      labelPlacement === 'right'
        ? { marginRight: 'var(--epods--space-inset-xs)', marginLeft: '0px' }
        : { marginLeft: 'var(--epods--space-inset-xs)', marginRight: '0px' },
  },
});
