/* eslint-disable @typescript-eslint/no-unused-vars, sonarjs/no-unused-vars */
import { mergeOverrides } from 'baseui';
import { Datepicker as DatePicker } from 'baseui/datepicker';
import enGB from 'date-fns/locale/en-GB';
import React, { useRef } from 'react';
import { withPermissionsProps } from '../../Utilities/hoc';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;
export const View = React.forwardRef((props: EpoType, ref: any) => {
  const {
    overrides,
    size = 'default',
    formatString,
    locale = enGB,
    clearable,
    value,
    warning,
    readOnly,
    disabled,
    password,
    placeholder,
    orientation,
    icon = 'calendar_today',
    iconPosition = 'before',
    range = false,
    clickableIcon = false,
    openOnFocus = true,
    ...rest
  } = props;

  const inputRef = useRef<HTMLInputElement | null>(null);
  const HTMLAttrs = getHTMLAttributes(props);
  const InputOverrides = { ...overrides?.Input };
  let localOverrides = overrides;

  // We enforce an Input here. why? I suppose it comes from the legacy code
  if (overrides?.Input) {
    const { Input: _input, ...restOverrides } = overrides;
    localOverrides = restOverrides;
  }

  const customOverridesResults = customOverrides(
    { ...props, inputRef },
    HTMLAttrs.dataProps,
    HTMLAttrs.ariaProps,
    InputOverrides
  );

  const getFormatString = (format?: string, timestamp?: boolean): string => {
    if (format) return format;
    return timestamp ? 'dd.MM.yyyy hh:mm' : 'dd.MM.yyyy';
  };

  return (
    <DatePicker
      {...rest}
      ref={ref}
      formatString={getFormatString(formatString, props.timeSelectStart)}
      overrides={overrides ? mergeOverrides(customOverridesResults, localOverrides) : customOverridesResults}
      locale={locale}
      value={value}
      clearable={!!(clearable && value)}
      disabled={readOnly ? true : disabled}
      range={range}
    />
  );
});
