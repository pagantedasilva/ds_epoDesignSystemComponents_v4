import { focusRing, focusRingInset } from '../../Themes/base/focusRing';
import { borderColor, borderWidth, paddingSize } from '../../Utilities/utils/Theming';

export const rootStyles = {
  display: 'inline-flex',
  alignItems: 'center',
  maxWidth: '100%',
  width: '100%',
};

export const avatarStyles = (size: any = 'default', background: boolean = false) => {
  return {
    backgroundColor: background ? 'var(--epods--color-bg-avatar)' : 'var(--epods--color-bg)',
    //width: size == 'mini' ? '26px' : '30px',
    minWidth: size == 'mini' ? '26px' : '30px',
    //maxWidth: size == 'mini' ? '26px' : '30px',
    height: size == 'mini' ? '26px' : '30px',
    minHeight: size == 'mini' ? '26px' : '30px',
    maxHeight: size == 'mini' ? '26px' : '30px',
    ...paddingSize('0px', '2px', '0px', '1px'),
    ...borderWidth('2px'),
    borderStyle: 'solid',
    ...borderColor('var(--epods--color-bg-avatar)'),
    fontFamily: 'var(--epods--font-base-semibold)',
    fontSize: size == 'mini' ? '14px' : '16px',
    color: background ? 'var(--epods--color-text-inverted)' : 'var(--epods--color-bg-avatar)',
    lineHeight: size == 'mini' ? '22px' : '26px',
    borderRadius: '15px',
    letterSpacing: '-0.8px',
    textAlign: 'center',
  };
};

export const nameStyles = (
  jsTruncation: boolean,
  letterBreak: boolean,
  clampLine: number,
  size: any,
  asBadge: boolean
) => {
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
  const _badgeBorder = asBadge
    ? {
        ...borderWidth('1px'),
        borderStyle: 'solid',
        ...borderColor('var(--epods--color-border-light)'),
        borderRadius: '4px',
        backgroundColor: 'var(--epods--color-bg)',
        fontSize: '14px',
        lineHeight: '22px',
        paddingLeft: 'var(--epods--space-inset-xs2)',
        paddingRight: 'var(--epods--space-inset-xs2)',
      }
    : {
        fontSize: 'var(--epods--font-size-c5)',
        lineHeight: 'var(--epods--line-height-c6)',
      };
  const _badgesize = asBadge ? {} : {};
  return {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: '0',
    //marginLeft: '0',
    marginLeft: 'var(--epods--space-inset-xs2)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)',
    overflow: 'hidden',
    ..._badgeBorder,
    ':focus': {
      ...focusRingInset,
    },
    ..._cssTruncation,
    ..._letterBreak,
  };
};
