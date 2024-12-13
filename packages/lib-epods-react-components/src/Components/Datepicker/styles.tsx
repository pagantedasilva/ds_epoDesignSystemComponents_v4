import { styled, StyleObject, StyletronComponent } from 'styletron-react';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';

export const MonthYearSelectIconContainer: StyletronComponent<any, any> = styled('div', {
  height: '20px',
});

export const MonthContainerStyles = (): StyleObject => {
  return {
    margin: 'var(--epods--space-inset-negative-s2)',
    gap: '0px',
  };
};

export const WeekdayHeaderStyles = (): StyleObject => {
  return {
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-p)',
    fontFamily: 'var(--epods--font-base)',
    width: 'var(--epods--calendar-day-width)',
    height: 'var(--epods--line-height-p)',
    marginBottom: 'var(--epods--calendar-week-padding-bottom)',
    paddingTop: '0',
    paddingBottom: '0',
    lineHeight: 'var(--epods--line-height-p)',
    backgroundColor: 'var(--epods--color-bg-heading)',
  };
};

const getDisabledColorIfNeedIt = (disabled: boolean) =>
  disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)';

export const DayStyles = ({ $isHighlighted, $selected, $isHovered, $outsideMonth, $date, $disabled }): StyleObject => {
  const today = new Date(new Date().setHours(0, 0, 0, 0)).toISOString();
  const isToday = $date.toISOString() === today;

  const bgColor = $selected
    ? {
        backgroundColor: 'var(--epods--color-bg-ds)',
        borderTopWidth: '1px',
        borderRightWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        ...borderStyle('solid'),
        borderTopColor: 'var(--epods--color-cyan-a-400)',
        borderRightColor: 'var(--epods--color-cyan-a-400)',
        borderBottomColor: 'var(--epods--color-cyan-a-400)',
        borderLeftColor: 'var(--epods--color-cyan-a-400)',
        outline: '1px solid var(--epods--color-cyan-a-400)',
      }
    : $isHovered
      ? {
          backgroundColor: 'transparent',
          borderTopWidth: '1px',
          borderRightWidth: '1px',
          borderBottomWidth: '1px',
          borderLeftWidth: '1px',
          ...borderStyle('solid'),
          borderTopColor: 'var(--epods--color-text-primary)',
          borderRightColor: 'var(--epods--color-text-primary)',
          borderBottomColor: 'var(--epods--color-text-primary)',
          borderLeftColor: 'var(--epods--color-text-primary)',
        }
      : {};

  const rangeBackgroundColor = {
    backgroundColor: 'var(--epods--color-bg-visited)',
  };
  return {
    width: 'var(--epods--calendar-day-width)',
    height: 'var(--epods--calendar-day-height)',
    lineHeight: 'var(--epods--calendar-day-height)',
    fontSize: 'var(--epods--font-size-p)',
    paddingBottom: '0',
    paddingTop: '0',
    marginTop: 'var(--epods--calendar-day-margin-top)',
    marginBottom: 'var(--epods--calendar-day-margin-bottom)',
    fontFamily: 'var(--epods--font-base)',
    color: $selected ? 'var(--epods--color-text-inverted)' : getDisabledColorIfNeedIt($disabled),
    ':before': {
      height: 'var(--epods--calendar-day-height)',
      top: 0,
      ...rangeBackgroundColor,
    },
    ':after': {
      ...borderRadius('var(--epods--border-radius)'),
      width: 'var(--epods--calendar-day-width)',
      height: 'var(--epods--calendar-day-height)',
      top: 0,
      left: 0,
      boxShadow: 'none',
      ...bgColor,
    },

    ':focus': {
      ':after': {
        ...(isToday
          ? borderColor('var(--epods--color-border-active) !important')
          : ($selected && !($isHovered || $isHighlighted)) || $outsideMonth
            ? borderColor('transparent')
            : borderColor('var(--epods--color-bg-primary)')),
      },
    },
    ':last-child:before': {
      borderBottomRightRadius: 'var(--epods--border-radius) !important',
      borderTopRightRadius: 'var(--epods--border-radius) !important',
    },
    ':first-child:before': {
      borderBottomLeftRadius: 'var(--epods--border-radius) !important',
      borderTopLeftRadius: 'var(--epods--border-radius) !important',
    },
  };
};

export const DatePickerSpacingGlobal = (): StyleObject => {
  return {
    paddingLeft: 'var(--epods--calendar-container-padding-horizontal)',
    paddingRight: 'var(--epods--calendar-container-padding-horizontal)',
    paddingTop: 'var(--epods--calendar-container-padding-top)',
    paddingBottom: 'var(--epods--calendar-container-padding-bottom)',
    margin: '0px',
    padding: '12px 7px',
  };
};

export const DatePickerSpacingMonthSelector = (): StyleObject => {
  return {
    paddingLeft: 'var(--epods--space-inset-m)',
    paddingRight: 'var(--epods--space-inset-m)',
    paddingTop: 'var(--epods--calendar-container-padding-top)',
    paddingBottom: 'var(--epods--calendar-container-padding-bottom)',
    backgroundColor: 'var(--epods--color-bg-heading)',
    width: '100%',
  };
};

export const DatePickerSpacingWeek = (): StyleObject => {
  return {
    paddingBottom: '0',
    marginTop: '0',
    marginBottom: '0',
    paddingTop: '0',
  };
};

export const DatePickerMonthSelectorOption = ({ $isHighlighted }): StyleObject => {
  const valueBorderColor = $isHighlighted ? 'var(--epods--color-text-primary)' : 'transparent';

  return {
    ...borderWidth('1px'),
    ...borderColor(valueBorderColor),
    ...borderStyle('solid'),
    ...borderRadius('var(--epods--border-radius)'),
    marginLeft: '4px',
    marginRight: '4px',
    color: 'var(--epods--color-text-primary)',
    fontFamily: 'var(--epods--font-base)',
    fontSize: '16px',
    lineHeight: '24px',
    paddingTop: '5px',
    paddingBottom: '5px',
    backgroundColor: 'var(--epods--color-bg-third-elevation)',
    fontWeight: '100',
    ':hover': {
      borderTopWidth: '1px',
      borderRightWidth: '1px',
      borderBottomWidth: '1px',
      borderLeftWidth: '1px',
      ...borderStyle('solid'),
      borderTopColor: 'var(--epods--color-text-primary)',
      borderRightColor: 'var(--epods--color-text-primary)',
      borderBottomColor: 'var(--epods--color-text-primary)',
      borderLeftColor: 'var(--epods--color-text-primary)',
      backgroundColor: 'var(--epods--color-bg-third-elevation) ',
      color: 'var(--epods--color-text-primary)',
    },
  } as StyleObject;
};
