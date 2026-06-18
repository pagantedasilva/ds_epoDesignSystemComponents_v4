import { mergeOverrides } from 'baseui';
import { TimePicker } from 'baseui/timepicker';
import React, { useEffect, useRef, useState } from 'react';
import { useStyletron } from '../../Themes';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';
import { ERROR_MESSAGE } from './components/InputComponent';
import { focusInputAfterClear } from './utils';

export const View = React.forwardRef<TimePicker<Date>, IDummyProps>((props, ref) => {
  const [css] = useStyletron();

  const {
    overrides,
    step = 900,
    timeZoneLabel,
    value: currentValue,
    onChange,
    clearable = true,
    nullable,
    noResultsMsg,
    ...rest
  } = props;

  const [value, setValue] = useState<Date | null>(currentValue ?? new Date());

  const [errorMessage, setErrorMessage] = useState(ERROR_MESSAGE.NO_VALUE);

  const controlRef = useRef(null);

  const selectRef = useRef<HTMLDivElement>(null);

  const timePickerOverrides = mergeOverrides(
    customOverrides({
      css,
      props: { ...props, ref: selectRef },
      timeZoneLabel,
      setValue,
      clearable,
      nullable,
      noResultsMsg: noResultsMsg || errorMessage,
      errorMessage,
      controlRef,
      setErrorMessage,
    }),
    overrides
  );

  // Make sure to sync the external value with the internal state
  // once it is changed by the user.
  useEffect(() => {
    setValue(currentValue ?? null);
  }, [currentValue]);

  return (
    <TimePicker
      ref={ref}
      {...rest}
      nullable={nullable}
      step={step}
      value={value}
      onChange={(date) => {
        onChange?.(date);

        setValue(date);

        if (date === null && nullable && clearable !== false) {
          focusInputAfterClear(selectRef);
        }
      }}
      format="24"
      overrides={timePickerOverrides}
    />
  );
});
