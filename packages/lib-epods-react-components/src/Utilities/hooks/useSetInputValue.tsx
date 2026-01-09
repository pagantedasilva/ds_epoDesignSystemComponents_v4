import { useState, useEffect, useRef } from 'react';

type UseSetInputValueOptions = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  preserveInputOnBlur?: boolean;
};

type UseSetInputValueReturn = {
  displayValue: string;
  updateInputValue: (newValue: string) => void;
  isControlled: boolean;
  commitPreviousValue: (value: string) => void;
  previousValue: string;
};

/**
 * Custom hook for managing input value state with support for both controlled and uncontrolled modes.
 * Provides two different behaviors based on the `preserveInputOnBlur` flag:
 *
 * - **`preserveInputOnBlur` = false (default)**: "Commit-on-action" behavior
 *   - onChange is called only when value is committed (Enter, button click, item selection)
 *   - Typing does not trigger onChange
 *   - On blur, input reverts to previous committed value
 *
 * - **`preserveInputOnBlur` = true**: "Real-time" behavior
 *   - onChange is called on every keystroke
 *   - On blur, input preserves whatever user typed
 *   - Acts like a standard controlled input
 *
 * @param value - Current value (makes the input controlled when provided)
 * @param defaultValue - Initial value for uncontrolled mode (default: '')
 * @param onChange - Callback function called when value changes
 * @param preserveInputOnBlur - When false, reverts to previous value on blur; when true, preserves typed value (default: false)
 *
 * @returns {Object} Hook return object containing:
 * @returns {string} displayValue - The current value to display in the input
 * @returns {function} updateInputValue - Function to update the input value (triggers onChange if preserveInputOnBlur=true)
 * @returns {boolean} isControlled - Boolean indicating if the input is in controlled mode (value !== undefined)
 * @returns {function} commitPreviousValue - Function to commit a value as the "previous" value (triggers onChange if preserveInputOnBlur=false)
 * @returns {string} previousValue - The last committed value (used for reverting on blur)
 */

export const useSetInputValue = ({
  value,
  defaultValue = '',
  onChange,
  preserveInputOnBlur = false,
}: UseSetInputValueOptions): UseSetInputValueReturn => {
  const isControlled = value !== undefined;

  const defaultValueRef = useRef(defaultValue).current;

  // Uncontrolled state storage
  const [internalValue, setInternalValue] = useState(defaultValueRef);

  // What the input shows (inputValue)
  const [displayValue, setDisplayValue] = useState(value ?? defaultValueRef);

  // Last committed value
  const [previousValue, setPreviousValue] = useState(value ?? defaultValueRef);

  // Controlled mode
  useEffect(() => {
    if (isControlled) {
      const v = value ?? '';
      setDisplayValue(v);
      setPreviousValue(v);
    }
  }, [value, isControlled]);

  // Uncontrolled mode
  useEffect(() => {
    if (!isControlled && defaultValue !== undefined) {
      setInternalValue(defaultValue);
      setDisplayValue(defaultValue);
      setPreviousValue(defaultValue);
    }
  }, [defaultValue, isControlled]);

  const updateInputValue = (newValue: string) => {
    setDisplayValue(newValue);
    if (!isControlled) {
      setInternalValue(newValue);
    }
    if (preserveInputOnBlur && onChange) {
      onChange(newValue);
    }
  };

  // Commit previous value when preserveInputOnBlur is false
  const commitPreviousValue = (previousValue: string) => {
    setPreviousValue(previousValue);
    if (!preserveInputOnBlur) {
      onChange?.(previousValue);
    }
  };

  return {
    displayValue,
    updateInputValue,
    isControlled,
    commitPreviousValue,
    previousValue,
  };
};
