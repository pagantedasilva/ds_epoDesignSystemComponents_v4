import React, { forwardRef, useMemo } from 'react';
import { StyledInput } from 'baseui/select/styled-components';
import debounce from 'lodash.debounce';
import { isValidRange, stringToDate } from '../utils';

export const ERROR_MESSAGE = {
  INVALID_TIME: 'Enter a valid time in 24-hour format.',
  NO_VALUE: 'Enter a time that matches the predefined intervals.',
};

const DIGITS_LENGTH_COLON_TRIGGER = 2;

export const InputComponent = forwardRef<HTMLInputElement, { [key: string]: any }>((props, ref) => {
  const { controlRef, setErrorMessage, onChange, errorMessage, ...rest } = props;

  const { focus, setInputValue } = controlRef.current ?? {};

  const focusInput = () => setTimeout(() => focus?.(), 100);

  const setError = useMemo(
    () =>
      debounce((date: ReturnType<typeof stringToDate>['date'], meta: ReturnType<typeof stringToDate>['meta']) => {
        const { hours, minutes } = meta;

        // Handle different error cases
        const getError = () => {
          const isValid = isValidRange(hours, minutes);

          if (hours?.toString().length > 2 || minutes?.toString().length > 2) {
            return ERROR_MESSAGE.INVALID_TIME;
          }

          if (!isValid) {
            return ERROR_MESSAGE.INVALID_TIME;
          }

          if (date?.toString() === 'Invalid Date') {
            return ERROR_MESSAGE.INVALID_TIME;
          }

          return ERROR_MESSAGE.NO_VALUE;
        };

        const newErrorMessage = getError();

        // Make sure that we don't update the error message
        // if the minutes are not provided and the errorMessage is the same as before.
        if (newErrorMessage === errorMessage || (!minutes && !isNaN(minutes ?? 0))) return;

        setErrorMessage(newErrorMessage);

        focusInput();
      }, 500),
    [errorMessage]
  );

  return (
    <StyledInput
      ref={ref}
      maxLength={5}
      {...rest}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
        const { value, defaultValue } = e.target ?? {};

        if (value.length === DIGITS_LENGTH_COLON_TRIGGER && !defaultValue.includes(':')) {
          setInputValue(`${value}:`);
          return;
        }

        onChange?.(e);

        const { date, meta } = stringToDate(value);

        setError(date, meta);
      }}
    />
  );
});
