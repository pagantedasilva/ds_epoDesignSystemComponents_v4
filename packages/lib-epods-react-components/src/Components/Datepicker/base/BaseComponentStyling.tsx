import {
  DatepickerMothSelectorOption,
  DatepickerSpacingGlobal,
  DatepickerSpacingMonthSelector,
  DatepickerSpacingWeek, DayStyles,
  WeekdayHeaderStyles
} from "../styles";
import * as meta from "../../../meta-data.json";
import React from "react";
import { borderRadius } from "../../../Utilities/utils/Theming";
import { getBaseCustomProps } from "../../../Utilities/types/SharedProps";
import { focusRing } from "../../../Themes/base/focusRing";
import { Delete } from 'baseui/icon';
import { Icon } from "../../Icon";

const monthButtonsStyling = {
  backgroundColor: 'transparent',
  fill: 'var(--epods--color-text-primary)',
  fontSize: '1.8rem',
  width: '2.0rem',
  height: '2.0rem',
  ':focus': {
    outline: 'none !important',
    border: 'none !important',
    boxShadow: '0 0 0 0.2rem var(--epods--color-focus)'
  }
}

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
  Input: {
    props: {
      overrides: {
        ClearIcon: {
          component: (props: any) => <Delete color="red" />
          // style: ({
          //           $theme,
          //           $isFocused,
          //           $disabled,
          //           $error,
          //           $positive,
          //           $adjoined,--epods--calendar-header-background:
          //           $size,
          //           $required,
          //           $position
          //         }) => ({
          //   outline: `${$theme.colors.warning600} solid`,
          //   backgroundColor: $theme.colors.warning600
          // })
          // component: (props: any) => <Delete {...props} />
          // component: (props: any) => <Delete
          //   role="button"
          //   tabIndex={0}
          //   style={{
          //     fontSize: '1.6rem',
          //     cursor: 'pointer',
          //     width: '2.0rem',
          //     height: '2.0rem',
          //     ':focus': focusRing,
          //   }}
          //   {...props}
          // />
        }
      }
    }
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
        height: '2.6rem',
        ...borderRadius('var(--epods--border-radius)'),
        ':focus': {
          outline: '0',
          boxShadow: '0 0 0 0.2rem var(--epods--color-focus)',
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
            backgroundColor: 'var(--epods--dropdown-panels-color-bg)',
          }),
        },
        Option: {
          style: () => DatepickerMothSelectorOption,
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
    style: ({ $isHighlighted, $selected, $isHovered, $theme }: any) => {
      return DayStyles($theme, $isHighlighted, $selected, $isHovered);
    },
  },
  NextButton: {
    style: () => monthButtonsStyling,
  },
  PrevButton: {
    style: () => monthButtonsStyling,
  }
})