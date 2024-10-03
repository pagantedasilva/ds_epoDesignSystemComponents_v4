import { mergeOverrides } from 'baseui';
import { ControlRef, Option } from 'baseui/select';
import MultiValue from 'baseui/select/multi-value';
import SelectComponent from 'baseui/select/select-component';
import SingleValue from 'baseui/select/value';
import React, { useCallback, useEffect, useState } from 'react';
import { LocaleProvider, useStyletron } from '../../Themes';
import { localeDropdown } from './i18n';
import { overrides as customOverrides } from './overrides';
import { presets } from './presets';
import { OptionLabel } from './styles';
import { IDummyProps } from './types';
import { filterOptions } from './utils';

/**
 * Used to use the expected ref - to be removed when we update baseui library
 * @param refs
 */
function useCombinedRefs(...refs: any) {
  const targetRef = React.useRef(null);

  React.useEffect(() => {
    refs.forEach((ref: any) => {
      if (!ref) return;

      if (typeof ref === 'function') {
        ref(targetRef.current);
      } else {
        ref.current = targetRef.current;
      }
    });
  }, [refs]);

  return targetRef;
}

const elementBefore = (_props: IDummyProps, option: Option, item: string) => {
  if (_props.itemBefore) {
    if (_props.preset == 'multi') {
      return item == 'selected'
        ? presets(option, _props.textMultiSummary?.toString()).multi.itemBefore.selected
        : presets(option, _props.textMultiSummary?.toString()).multi.itemBefore.default;
    }
    return item == 'selected' ? _props.itemBefore.selected?.() : _props.itemBefore.default?.();
  }
};

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const {
    error,
    backspaceRemoves = true,
    onBlurResetsInput = true,
    icon = 'search',
    labelKey = 'label',
    valueKey = 'id',
    positive = false,
    size = 'default',
    onSelectResetsInput = true,
    escapeClearsValue = true,
    overrides,
    getOptionLabel,
    value,
    startOpen,
    onOpen,
    onClose,
    disabled,
    readOnly,
    multi,
    autoSelectOnFocus = false,
  } = props;

  const [css] = useStyletron();
  const [isExpanded, setIsExpanded] = useState<boolean>(!!startOpen);
  const [isFreshFocus, setIsFreshFocus] = useState<boolean>(true);
  const [typing, setTyping] = useState<string>('');
  const [filteredOptions, setFilteredOptions] = useState<Array<any>>((props.options as any) || []);

  const innerRef = ref?.current;
  const combinedRef = useCombinedRefs(ref, innerRef);
  const mountNodeRef = React.useRef<HTMLSpanElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const containsNode = (parent: HTMLElement, child: HTMLElement) => {
    return child && parent && parent.contains(child);
  };

  const findTargetElement = (startingElement: HTMLElement | null): HTMLElement | null => {
    let currentElement: HTMLElement | null = startingElement;

    while (currentElement) {
      if (currentElement.matches('[data-epo="epo-dropdown-single-value"]')) {
        return currentElement;
      }

      currentElement = (currentElement.previousElementSibling as HTMLElement) || currentElement.parentElement;
    }

    return null;
  };

  const isElementFocused = (element: any) => {
    let activeElement = document.activeElement;

    while (activeElement && activeElement.shadowRoot) {
      activeElement = activeElement.shadowRoot.activeElement;
    }

    return activeElement === element;
  };

  useEffect(() => {
    const localRef: any = combinedRef.current;
    if (localRef) {
      const handleTouchOutside = (event: TouchEvent) => {
        const target = event.composedPath()[0] as HTMLElement;

        if (containsNode(localRef.dropdown.current, target)) return;

        if (!containsNode(localRef.anchor.current, target)) {
          localRef.props.onClose();
        }
      };

      const handleClickOutside = (event: MouseEvent) => {
        const target = event.composedPath()[0] as HTMLElement;

        if (localRef.justSelected) {
          localRef.justSelected = false;
          return;
        }

        if (containsNode(localRef.dropdown.current, target)) return;

        const isFocused = localRef.state.isFocused || localRef.state.isPseudoFocused;
        if (isFocused && !containsNode(localRef.anchor.current, target)) {
          localRef.handleBlur(event);
        }
      };
      localRef.handleTouchOutside = handleTouchOutside;
      localRef.handleClickOutside = handleClickOutside;
    }
  }, [combinedRef, containsNode]);

  //TODO: The handleKeydown, onFocus and everything related to the feature of autoSelectOnFocus will be removed after the combobox is implemented
  useEffect(() => {
    setFilteredOptions(props.options as any);
  }, [props.options]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (inputRef.current && isElementFocused(inputRef.current) && autoSelectOnFocus) {
        const targetElement = findTargetElement(inputRef.current);
        if (!targetElement) return;

        if (event.key.length === 1) {
          if (isFreshFocus) {
            targetElement.textContent = event.key;
            setTyping(event.key);
            setIsFreshFocus(false);
          } else {
            targetElement.textContent = typing + event.key;
            setTyping((prev) => prev + event.key);
          }

          // Filter options based on new input
          const filtered = filterOptions(props.options, typing + event.key, props.getOptionLabel, labelKey);
          setFilteredOptions(filtered);
          event.preventDefault();
        }
      }
    },
    [typing, isFreshFocus, props.options, labelKey, props.getOptionLabel, props.onInputChange]
  );

  useEffect(() => {
    const currentInput = inputRef.current;
    if (currentInput) {
      currentInput.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      if (currentInput) {
        currentInput.removeEventListener('keydown', handleKeyDown);
      }
    };
  }, [handleKeyDown]);

  const handleFocus = useCallback(() => {
    if (inputRef.current && autoSelectOnFocus) {
      const selectedDiv = document.querySelector('[data-epo="epo-dropdown-single-value"]');

      if (selectedDiv) {
        const range = document.createRange();
        const selection = window.getSelection();

        if (selection) {
          range.selectNodeContents(selectedDiv);
          selection.removeAllRanges();
          selection.addRange(range);
        }

        setIsFreshFocus(true);
      }
    }
  }, [autoSelectOnFocus]);

  const getLabel = React.useCallback(
    ({ option }: Option) => {
      const itemBefore = value?.find((element: Option) => element.id == option.id) ? (
        <span>{elementBefore(props, option, 'selected')}</span>
      ) : (
        <span>{elementBefore(props, option, 'default')}</span>
      );

      return (
        <>
          {option.separator ? (
            <div
              className={css({
                height: '1px',
                background: 'var(--epods--color-border-light)',
                width: '100%',
                marginTop: '0',
                marginBottom: '0',
              })}
            />
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                height: `var(--epods--list-item-${size}-height)`,
              }}
            >
              <span>{itemBefore}</span>
              <span>{option.before}</span>
              {/* Note: we need font-family inherit as the selected one
					is bold and the global styles for the span override this :( */}
              <OptionLabel>{option.label}</OptionLabel>
              <span>{option.after}</span>
            </div>
          )}
        </>
      );
    },
    [css, value, props, size]
  );

  const handleOpen = React.useCallback(() => {
    setIsExpanded(true);
    onOpen && onOpen();
  }, [onOpen]);

  const handleClose = React.useCallback(() => {
    setIsExpanded(false);
    onClose && onClose();
  }, [onClose]);

  const localOverrides = customOverrides(
    props,
    isExpanded,
    positive,
    icon,
    css,
    mountNodeRef,
    combinedRef,
    autoSelectOnFocus
  );

  return (
    <LocaleProvider locale={localeDropdown(props)}>
      <div>
        <SelectComponent
          {...props}
          ref={combinedRef}
          valueComponent={multi ? MultiValue : SingleValue}
          error={error}
          onBlurResetsInput={onBlurResetsInput}
          backspaceRemoves={backspaceRemoves}
          onSelectResetsInput={onSelectResetsInput}
          escapeClearsValue={escapeClearsValue}
          getOptionLabel={getOptionLabel || getLabel}
          labelKey={labelKey}
          valueKey={valueKey}
          disabled={disabled || readOnly}
          onOpen={handleOpen}
          onClose={handleClose}
          overrides={overrides ? mergeOverrides(localOverrides, overrides) : localOverrides}
          options={filteredOptions}
          onFocus={(event) => {
            handleFocus();
            props.onFocus && props.onFocus(event);
          }}
          controlRef={inputRef as ControlRef}
        />
        <span ref={mountNodeRef}></span>
      </div>
    </LocaleProvider>
  );
});

export default View;
