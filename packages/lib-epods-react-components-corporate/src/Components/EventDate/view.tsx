import React, { useMemo } from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { EventDateProps, EventDateContent, EVENT_DATE_TYPES, EVENT_DATE_VARIANTS } from './types';
import {
  buildMonthRangeDisplay,
  buildDateRangeDisplay,
  VARIANT_STYLES,
  getRangeRootStyles,
  createClassNameBuilders,
} from './helpers/helpers';
import meta from '../../meta-data.json';

export const View = React.forwardRef<HTMLDivElement, EventDateProps>(
  (
    {
      variant = EVENT_DATE_VARIANTS.simple,
      type = EVENT_DATE_TYPES.date,
      startMonth,
      endMonth,
      month,
      startDate,
      endDate,
      date,
      className,
      overrides,
      ...rest
    },
    ref
  ) => {
    const [css] = useStyletron();

    const variantStyles = VARIANT_STYLES[variant];
    const buildClassNames = createClassNameBuilders(variant, css, className, overrides);

    const getRangeRootClass = () => buildClassNames.root(getRangeRootStyles(variant));

    const monthRangeDisplay = buildMonthRangeDisplay(startMonth, endMonth, css);
    const dateRangeDisplay = buildDateRangeDisplay(startDate, endDate);

    const buildDateContent = (): EventDateContent => ({
      rootClassName: buildClassNames.root(variantStyles.root),
      monthClassName: buildClassNames.month(),
      dayClassName: buildClassNames.day(),
      monthContent: month ?? '',
      dayContent: date ?? '',
    });

    const buildDateRangeContent = (): EventDateContent => ({
      rootClassName: getRangeRootClass(),
      monthClassName: buildClassNames.month(),
      dayClassName: buildClassNames.day(),
      monthContent: month ?? '',
      dayContent: dateRangeDisplay ?? '',
    });

    const buildMonthRangeContent = (): EventDateContent => ({
      rootClassName: getRangeRootClass(),
      monthClassName: buildClassNames.month(),
      dayClassName: buildClassNames.day(),
      monthContent: monthRangeDisplay ?? '',
      dayContent: dateRangeDisplay ?? '',
    });

    const content = useMemo(() => {
      switch (type) {
        case EVENT_DATE_TYPES['date-range']:
          return buildDateRangeContent();
        case EVENT_DATE_TYPES['month-range']:
          return buildMonthRangeContent();
        case EVENT_DATE_TYPES.date:
        default:
          return buildDateContent();
      }
    }, [type, variant, css, month, startMonth, endMonth, date, startDate, endDate, overrides]);

    const { rootClassName, monthContent, dayContent, monthClassName, dayClassName } = content;

    return (
      <div data-epo={`epo-eventdate-${meta.version}`} ref={ref} {...rest} className={rootClassName}>
        {monthContent && <div className={monthClassName}>{monthContent}</div>}
        {dayContent && <div className={dayClassName}>{dayContent}</div>}
      </div>
    );
  }
);
