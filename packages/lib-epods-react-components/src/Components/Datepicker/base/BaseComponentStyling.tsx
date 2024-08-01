import {
  DatepickerMonthSelectorOption,
  DatepickerSpacingGlobal,
  DatepickerSpacingMonthSelector,
  DatepickerSpacingWeek,
  DayStyles,
  WeekdayHeaderStyles,
} from '../../Calendar-base/styles';
import * as meta from '../../../meta-data.json';
import React from 'react';
import { borderRadius } from '../../../Utilities/utils/Theming';
import { getBaseCustomProps } from '../../../Utilities/types/SharedProps';
import { CloseIconComponent } from '../../../Utilities/utils/Theming';

const monthButtonsStyling = {
  backgroundColor: 'transparent',
  fill: 'var(--epods--color-text-primary)',
  fontSize: '18px',
  width: '20px',
  height: '20px',
  ':focus': {
    outline: 'none !important',
    border: 'none !important',
    boxShadow: '0 0 0 2px var(--epods--color-border-focus)',
  },
};

export const BaseComponentStyling = (props: any) => ({
  Root: {
    props: {
      ...{
        className: props.className,
        'data-epo': `epo-datepicker-${meta.version}`,
        part: `epo-datepicker-${meta.version}`,
        ...getBaseCustomProps(props),
      },
    },
  },
  CalendarContainer: {
    style: ({ $theme }: any) => DatepickerSpacingGlobal($theme),
  },
  CalendarHeader: {
    style: ({ $theme }: any) => DatepickerSpacingMonthSelector($theme),
  },
  MonthYearSelectButton: {
    style: ({ $theme }: any) => {
      return {
        height: '26px',
        ...borderRadius('var(--epods--border-radius)'),
        ':focus': {
          outline: '0',
          boxShadow: '0 0 0 2px var(--epods--color-border-focus)',
        },
      };
    },
  },
  MonthYearSelectStatefulMenu: {
    props: {
      overrides: {
        List: {
          style: () => ({
            ...borderRadius('var(--epods--border-radius)'),
            backgroundColor: 'var(--epods--color-bg-third-elevation)',
          }),
        },
        Option: {
          style: () => DatepickerMonthSelectorOption,
        },
      },
    },
  },
  WeekdayHeader: {
    style: ({ $theme }: any) => WeekdayHeaderStyles($theme),
  },
  Week: {
    style: ({ $theme }: any) => DatepickerSpacingWeek($theme),
  },
  Day: {
    style: (props: any) => {
      return DayStyles(props);
    },
  },
  NextButton: {
    style: () => monthButtonsStyling,
  },
  PrevButton: {
    style: () => monthButtonsStyling,
  },
  Input: {
    props: {
      overrides: {
        Input: {
          style: () => {
            return { color: 'var(--epods--color-text-primary)' };
          },
        },
        ClearIcon: {
          component: ({
            $isFocused,
            $isFocusVisible,
            $disabled,
            $size,
            $error,
            $positive,
            $required,
            $adjoined,
            ...args
          }: any) => <CloseIconComponent tooltipContent="Clear" {...args} />,
        },
      },
    },
  },
});
