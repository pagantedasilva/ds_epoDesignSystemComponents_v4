import { focusRing, focusRingInset } from '../../Themes/base/focusRing';
import { borderColor, borderWidth } from '../../Utilities/utils/Theming';

export const rootStyles = {
  display: 'inline-flex',
  alignItems: 'center',
  maxWidth: '100%',
  width: '100%',
};

export const avatarStyles = {
  backgroundColor: 'var(--epods--color-bg)',
  width: '30px',
  minWidth: '30px',
  maxWidth: '30px',
  height: '30px',
  minHeight: '30px',
  maxHeight: '30px',
  ...borderWidth('1px'),
  borderStyle: 'solid',
  ...borderColor('var(--epods--color-primary)'),
  fontFamily: 'var(--epods--font-base)',
  color: 'var(--epods--color-primary)',
  lineHeight: '28px',
  borderRadius: '15px',
  letterSpacing: '-0.8px',
  textAlign: 'center',
};

export const nameStyles = (jsTruncation: boolean, letterBreak: boolean, clampLine: number) => {
  const _cssTruncation = jsTruncation
    ? {}
    : {
        display: '-webkit-inline-box !important',
        '-webkit-line-clamp': clampLine,
        '-webkit-box-orient': 'vertical',
        overflow: 'hidden !important',
        whiteSpace: 'normal !important',
      };
  const _letterBreak = letterBreak ? { lineBreak: 'anywhere' } : {};
  return {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: '0',
    marginLeft: '0',
    paddingLeft: 'var(--epods--space-inset-xs2)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-c5)',
    lineHeight: 'var(--epods--line-height-c6)',
    ':focus': {
      ...focusRingInset,
    },
    ..._cssTruncation,
    ..._letterBreak,
  };
};
