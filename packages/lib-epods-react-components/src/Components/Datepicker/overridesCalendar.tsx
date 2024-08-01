import { DatepickerOverrides as DatePickerOverrides } from 'baseui/datepicker';
import React from 'react';
import { useStyletron } from '../../Themes';
import { borderRadius } from '../../Utilities/utils/Theming';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { StatefulPopover } from '../Popover';
import { datePickerLiterals } from './i18n';
import {
  DatePickerMonthSelectorOption,
  DatePickerSpacingGlobal,
  DatePickerSpacingMonthSelector,
  DatePickerSpacingWeek,
  DayStyles,
  MonthContainerStyles,
  WeekdayHeaderStyles,
} from './styles';

const YearButton = (): React.JSX.Element => {
  const [css] = useStyletron();
  return (
    <MIcon
      icon="keyboard_arrow_down"
      color="var(--epods--color-text-primary)"
      size="small"
      className={css({ marginLeft: 'var(--epods--space-inset-xs)' })}
    />
  );
};

const MonthButtons = ({ icon, tooltip, children, ...rest }) => {
  return (
    <StatefulPopover triggerType="hover" content={tooltip} placement="top">
      <Button theme="tertiary-phantom" size="compact" iconBefore={icon} {...rest} />
    </StatefulPopover>
  );
};

export const calendarOverrides = (): DatePickerOverrides => {
  return {
    CalendarHeader: {
      style: ({ $theme }) => DatePickerSpacingMonthSelector($theme),
    },
    CalendarContainer: {
      style: ({ $theme }) => DatePickerSpacingGlobal($theme),
    },
    MonthContainer: {
      style: (props) => MonthContainerStyles(props),
    },
    MonthYearSelectButton: {
      style: () => {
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
    MonthYearSelectIconContainer: {
      component: () => <YearButton />,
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
            style: (data) => {
              return DatePickerMonthSelectorOption(data);
            },
          },
        },
      },
    },
    NextButton: {
      component: ({ ...args }) => {
        return <MonthButtons icon="navigate_next" tooltip={datePickerLiterals.nextMonth} {...args} />;
      },
    },
    PrevButton: {
      component: ({ ...args }) => {
        return <MonthButtons icon="navigate_before" tooltip={datePickerLiterals.prevMonth} {...args} />;
      },
    },
    WeekdayHeader: {
      style: ({ $theme }) => WeekdayHeaderStyles($theme),
    },
    Week: {
      style: () => DatePickerSpacingWeek(),
    },
    Day: {
      style: (props) => DayStyles(props),
    },
  };
};
