export const calendarFlyoutOverrides = (value) => {
  const currentDate = new Date();
  const getSimpleDate = (d) => {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };

  return {
    Day: {
      style: ({ $date }) => {
        const otherDate = new Date($date);
        const isToday = getSimpleDate(currentDate).getTime() === getSimpleDate(otherDate).getTime();
        const isCurrentDateInValue =
          Array.isArray(value) &&
          value.length > 0 &&
          value.some((val) => {
            return getSimpleDate(new Date(val)).getTime() === getSimpleDate(currentDate).getTime();
          });

        const borderStyle =
          isToday && !isCurrentDateInValue ? 'solid 1px var(--epods--calendar-day-today-border)' : 'none';
        return {
          border: borderStyle,
          borderRadius: '4px',
        };
      },
    },
  };
};

export const monthYearPickerOverrides = {
  CalendarContainer: {
    style: {
      display: 'none',
    },
  },
  MonthHeader: {
    style: {
      display: 'none',
    },
  },
};
