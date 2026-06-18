import React from 'react';

/**
 * Focus the input after it was cleared.
 * @param {React.MutableRefObject<HTMLDivElement | null>} selectRef
 */
export const focusInputAfterClear = (selectRef: React.MutableRefObject<HTMLDivElement | null>) =>
  setTimeout(() => {
    const inputElement = selectRef.current?.querySelector('input');

    if (inputElement) {
      inputElement.focus();
      inputElement.setSelectionRange(inputElement.value.length, inputElement.value.length);
    }
  }, 0);

/**
 * Convert input string value to the Date object.
 * @param value
 * @returns `{date: Date, meta: {hours: number, minutes: number}}`
 */
export const stringToDate = (value: string) => {
  const [hours, minutes] = value.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  return {
    date,
    meta: { hours, minutes },
  };
};

/**
 * Verify if the date is in the valid range.
 * @param hours
 * @param minutes
 * @returns boolean
 */
export const isValidRange = (hours: number, minutes: number) => {
  const isHoursValid = hours >= 0 && hours <= 23;
  const isMinutesValid = minutes >= 0 && minutes <= 59;
  return isHoursValid && isMinutesValid;
};
