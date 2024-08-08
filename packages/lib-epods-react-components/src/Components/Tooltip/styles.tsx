export const commonTooltipInnerOverrides = (size = 'default') => ({
  borderTopRightRadius: 'var(--epods--tooltip-radius)',
  borderTopLeftRadius: 'var(--epods--tooltip-radius)',
  borderBottomRightRadius: 'var(--epods--tooltip-radius)',
  borderBottomLeftRadius: 'var(--epods--tooltip-radius)',
  paddingLeft: 'var(--epods--tooltip-padding-left-right)',
  paddingRight: 'var(--epods--tooltip-padding-left-right)',
  paddingTop: 'var(--epods--tooltip-padding-top-bottom)',
  paddingBottom: 'var(--epods--tooltip-padding-top-bottom)',
  backgroundColor: 'var(--epods--tooltip-background)',
  color: 'var(--epods--tooltip-text)',
  borderTopWidth: '0',
  borderBottomWidth: '0',
  borderRightWidth: '0',
  borderLeftWidth: '0',
  fontSize: 'var(--epods--tooltip-' + size + '-font-size)',
  lineHeight: 'var(--epods--tooltip-' + size + '-line-height)',
});

export const commonTooltipBodyOverrides = {
  borderTopRightRadius: 'var(--epods--tooltip-radius)',
  borderTopLeftRadius: 'var(--epods--tooltip-radius)',
  borderBottomRightRadius: 'var(--epods--tooltip-radius)',
  borderBottomLeftRadius: 'var(--epods--tooltip-radius)',
  borderTopWidth: '0',
  borderBottomWidth: '0',
  borderRightWidth: '0',
  borderLeftWidth: '0',
};

export const commonTooltipArrowOverrides = {
  backgroundColor: 'var(--epods--tooltip-background)',
};
