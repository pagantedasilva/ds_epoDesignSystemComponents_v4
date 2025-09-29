export const tooltipOverrides = {
  Body: {
    style: ({ $placement }) => {
      const offset = 'var(--epods--tooltip-margin-offset)';
      const margins = {
        top: { marginBottom: offset },
        bottom: { marginTop: offset },
        left: { marginRight: offset },
        right: { marginLeft: offset },
      };
      return {
        ...margins[$placement],
        fontWeight: 'var(--epods--tooltip-fontWeight)',
      };
    },
  },
  Arrow: {
    style: {
      width: 'var(--epods--tooltip-arrow-size)',
      height: 'var(--epods--tooltip-arrow-size)',
    },
  },
};
