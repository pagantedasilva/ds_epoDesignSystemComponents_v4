import { styled, StyleObject, StyletronComponent } from 'styletron-react';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';

const COLOR_TEXT_PRIMARY = 'var(--epods--color-text-primary)';
const FONT_BASE = 'var(--epods--font-base)';
const CALENDAR_DAY_WIDTH = 'var(--epods--calendar-day-width)';
const CALENDAR_DAY_HEIGHT = 'var(--epods--calendar-day-height)';
const BORDER_RADIUS_IMPORTANT = 'var(--epods--border-radius) !important';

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
    color: COLOR_TEXT_PRIMARY,
    fontSize: 'var(--epods--font-size-p)',
    fontFamily: FONT_BASE,
    width: CALENDAR_DAY_WIDTH,
    height: 'var(--epods--line-height-p)',
    marginBottom: 'var(--epods--calendar-week-padding-bottom)',
    paddingTop: '0',
    paddingBottom: '0',
    lineHeight: 'var(--epods--line-height-p)',
    backgroundColor: 'var(--epods--color-bg-heading)',
  };
};

const getDisabledColorIfNeedIt = (disabled: boolean) =>
  disabled ? 'var(--epods--color-text-disabled)' : COLOR_TEXT_PRIMARY;

export const DayStyles = ({ $isHighlighted, $selected, $isHovered, $outsideMonth, $date, $disabled }): StyleObject => {
  const today = new Date(new Date().setHours(0, 0, 0, 0)).toISOString();
  const isToday = $date.toISOString() === today;

  const getFocusAfterBorderColor = () => {
    if (isToday) {
      return borderColor('var(--epods--color-border-active) !important');
    }
    if (($selected && !($isHovered || $isHighlighted)) || $outsideMonth) {
      return borderColor('transparent');
    }
    return borderColor('var(--epods--color-bg-primary)');
  };

  const baseBorder = {
    ...borderWidth('1px'),
    ...borderStyle('solid'),
  };

  const getBgColor = () => {
    if ($selected) {
      return {
        ...baseBorder,
        backgroundColor: 'var(--epods--color-bg-ds)',
        ...borderColor('var(--epods--color-cyan-a-400)'),
        outline: '1px solid var(--epods--color-cyan-a-400)',
      };
    }
    if ($isHovered) {
      return {
        ...baseBorder,
        backgroundColor: 'transparent',
        ...borderColor(COLOR_TEXT_PRIMARY),
      };
    }
    return {};
  };

  const rangeBackgroundColor = {
    backgroundColor: 'var(--epods--color-bg-visited)',
  };
  return {
    width: CALENDAR_DAY_WIDTH,
    height: CALENDAR_DAY_HEIGHT,
    lineHeight: CALENDAR_DAY_HEIGHT,
    fontSize: 'var(--epods--font-size-p)',
    paddingBottom: '0',
    paddingTop: '0',
    marginTop: 'var(--epods--calendar-day-margin-top)',
    marginBottom: 'var(--epods--calendar-day-margin-bottom)',
    fontFamily: FONT_BASE,
    color: $selected ? 'var(--epods--color-text-inverted)' : getDisabledColorIfNeedIt($disabled),
    ':before': {
      height: CALENDAR_DAY_HEIGHT,
      top: 0,
      ...rangeBackgroundColor,
    },
    ':after': {
      ...borderRadius('var(--epods--border-radius)'),
      width: CALENDAR_DAY_WIDTH,
      height: CALENDAR_DAY_HEIGHT,
      top: 0,
      left: 0,
      boxShadow: 'none',
      ...getBgColor(),
    },
    ':focus': {
      ':after': {
        ...getFocusAfterBorderColor(),
      },
    },
    ':last-child:before': {
      borderBottomRightRadius: BORDER_RADIUS_IMPORTANT,
      borderTopRightRadius: BORDER_RADIUS_IMPORTANT,
    },
    ':first-child:before': {
      borderBottomLeftRadius: BORDER_RADIUS_IMPORTANT,
      borderTopLeftRadius: BORDER_RADIUS_IMPORTANT,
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
  const valueBorderColor = $isHighlighted ? COLOR_TEXT_PRIMARY : 'transparent';

  return {
    ...borderWidth('1px'),
    ...borderColor(valueBorderColor),
    ...borderStyle('solid'),
    ...borderRadius('var(--epods--border-radius)'),
    marginLeft: '4px',
    marginRight: '4px',
    color: COLOR_TEXT_PRIMARY,
    fontFamily: FONT_BASE,
    fontSize: '16px',
    lineHeight: '24px',
    paddingTop: '5px',
    paddingBottom: '5px',
    backgroundColor: 'var(--epods--color-bg-third-elevation)',
    fontWeight: '100',
    ':hover': {
      ...borderWidth('1px'),
      ...borderStyle('solid'),
      ...borderColor(COLOR_TEXT_PRIMARY),
      backgroundColor: 'var(--epods--color-bg-third-elevation)',
      color: COLOR_TEXT_PRIMARY,
    },
  } as StyleObject;
};
