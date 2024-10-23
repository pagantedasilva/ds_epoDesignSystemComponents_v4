/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker } from 'baseui/datepicker';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';
import { enGB } from 'date-fns/locale';

type EpoType = IDummyProps & withPermissionsProps;
export const View = React.forwardRef((props: EpoType, ref: any) => {
  const {
    overrides,
    size = 'default',
    formatString,
    locale = enGB,
    clearable,
    value,
    readOnly,
    disabled,
    icon = 'calendar_today',
    iconPosition = 'before',
    range = false,
    ...rest
  } = props;
  const HTMLAttrs = getHTMLAttributes(props);
  let InputOverrides = { ...overrides?.Input };
  let localOverrides = overrides;
  
  // We enforce an Input here. why? I suppose it comes from the legacy code
  if (overrides?.Input) {
    let { Input: any, ...restOverrides } = overrides;
    localOverrides = restOverrides;
  }

  const customOverridesResults = customOverrides(
    props,
    HTMLAttrs.dataProps,
    HTMLAttrs.ariaProps,
    HTMLAttrs.rest,
    InputOverrides
  );

  const currentDate = new Date();
  const getSimpleDate = (d) => {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()); 
  };
  const corporateOverrides = {
    Day: {
      style: ({ $date }) => {
        const otherDate = new Date($date);
        const isToday = getSimpleDate(currentDate).getTime() === getSimpleDate(otherDate).getTime();
        const isCurrentDateInValue = Array.isArray(value) && value.length > 0 && value.some(val => {
          return getSimpleDate(new Date(val)).getTime() === getSimpleDate(currentDate).getTime();
        });

        const borderStyle = isToday && !isCurrentDateInValue ? 'solid 1px var(--epods--calendar-day-today-border)' : 'none';
        return {
          border: borderStyle,
          borderRadius: '4px',
        };
      },
    },
  };


  return (
    <>
      <Datepicker
        {...rest}
        ref={ref}
        formatString={formatString ? formatString : props.timeSelectStart ? 'dd.MM.yyyy hh:mm' : 'dd.MM.yyyy'}
        overrides={mergeOverrides(customOverridesResults, mergeOverrides(localOverrides as any, corporateOverrides))}
        locale={locale}
        value={value}
        clearable={!!(clearable && value)}
        disabled={readOnly ? true : disabled}
        range={range}
      />
    </>
  );
});
