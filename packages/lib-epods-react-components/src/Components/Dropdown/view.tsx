import React, { useCallback, useEffect, useState } from 'react';
import { IDummyProps } from './types';
import { localeDropdown } from './i18n';
import { presets } from './presets';
import { OptionLabel } from './styles';
import { overrides as customOverrides } from './overrides';
import { LocaleProvider, useStyletron } from '../../Themes';
import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';
import { filterOptions } from './utils';
const Highlighter = require('react-highlight-words');

const SelectComponent = require('baseui/select/select-component').default;
const MultiValue = require('baseui/select/multi-value').default;
const SingleValue = require('baseui/select/value').default;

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
    autoSelectOnFocus = false,
    highlightedSearch = false,
  } = props;

  const [css] = useStyletron();
  const [isExpanded, setIsExpanded] = useState<boolean>(!!props.startOpen);
  const [isFreshFocus, setIsFreshFocus] = useState<boolean>(true);
  const [typing, setTyping] = useState<string>('');
  const [filteredOptions, setFilteredOptions] = useState<Array<any>>((props.options as any) || []);
  const [inputValue, setInputValue] = useState('');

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
      localRef.handleTouchOutside = (event: TouchEvent) => {
        const target = event.composedPath()[0];

        if (containsNode(localRef.dropdown.current, target as HTMLElement)) return;

        if (!containsNode(localRef.anchor.current, target as HTMLElement)) {
          localRef.props.onClose();
        }
      };

      localRef.handleClickOutside = function (event: MouseEvent) {
        const target = event.composedPath()[0];
        if (localRef.justSelected) {
          localRef.justSelected = false;
          return;
        }
        if (containsNode(localRef.dropdown.current, target as HTMLElement)) {
          return;
        }

        const isFocused = localRef.state.isFocused || localRef.state.isPseudoFocused;
        if (isFocused && !containsNode(localRef.anchor.current, target as HTMLElement)) {
          localRef.handleBlur(event);
        }
      };
    }
  }, [combinedRef]);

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
    if (!inputRef.current || !autoSelectOnFocus) return;

    const targetElement = findTargetElement(inputRef.current);
    if (!targetElement) return;

    if (targetElement) {
      const range = document.createRange();
      const selection = window.getSelection();

      if (selection) {
        range.selectNodeContents(targetElement);
        selection.removeAllRanges();
        selection.addRange(range);
      }

      setIsFreshFocus(true);
    }
  }, [autoSelectOnFocus]);

  const elementBefore = (_props: any, option: any, item: any) => {
    if (_props.itemBefore) {
      if (_props.preset == 'multi') {
        return item == 'selected'
          ? presets(option, _props.textMultiSummary).multi.itemBefore.selected
          : presets(option, _props.textMultiSummary).multi.itemBefore.default;
      }
      return item == 'selected' ? _props.itemBefore.selected : _props.itemBefore.default;
    }
  };

  const applyHighlight = (text: string) => {
    return (
      <Highlighter
        searchWords={[inputValue]}
        autoEscape={true}
        textToHighlight={text}
        highlightStyle={{ fontWeight: 'bold', backgroundColor: 'transparent' }}
      />
    );
  };

  const getLabel = ({ option }: any) => {
    const itemBefore =
      props.value && props.value.find((element: any) => element.id == option.id) ? (
        <span className={css({ display: 'var(--epods--dropdown-popover-option-multi-checkbox-display)' })}>
          {elementBefore(props, option, 'selected')}
        </span>
      ) : (
        <span className={css({ display: 'var(--epods--dropdown-popover-option-multi-checkbox-display)' })}>
          {elementBefore(props, option, 'default')}
        </span>
      );

    return (
      <React.Fragment>
        {option.separator ? (
          <div
            className={css({
              height: '1px',
              background: 'var(--epods--color-border-light)',
              width: '100%',
              marginTop: '0',
              marginBottom: '0',
            })}
          ></div>
        ) : (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              minHeight: 'var(--epods--list-item-' + size + '-height)',
              paddingLeft: '8px',
            }}
          >
            {itemBefore}
            <span>{highlightedSearch ? applyHighlight(option.before) : option.before}</span>
            {/* Note: we need font-family inherit as the selected one
            is bold and the global styles for the span override this :( */}
            <OptionLabel>{highlightedSearch ? applyHighlight(option.label) : option.label}</OptionLabel>
            <span>{option.after}</span>
          </div>
        )}
      </React.Fragment>
    );
  };

  const localOverrides = customOverrides(
    props,
    isExpanded,
    positive,
    icon,
    css,
    mountNodeRef,
    combinedRef,
    autoSelectOnFocus
  ) as any;

  return (
    <LocaleProvider locale={localeDropdown(props)}>
      <div>
        <SelectComponent
          {...props}
          onInputChange={(e) => {
            props.onInputChange && props.onInputChange(e);
            highlightedSearch && setInputValue(e.target.value);
          }}
          ref={combinedRef}
          valueComponent={props.multi ? MultiValue : SingleValue}
          error={error}
          onBlurResetsInput={onBlurResetsInput}
          backspaceRemoves={backspaceRemoves}
          onSelectResetsInput={onSelectResetsInput}
          escapeClearsValue={escapeClearsValue}
          getOptionLabel={getOptionLabel || getLabel}
          labelKey={labelKey}
          valueKey={valueKey}
          disabled={props.disabled || props.readOnly}
          onOpen={() => {
            setIsExpanded(true);
            props.onOpen && props.onOpen();
          }}
          onClose={() => {
            setIsExpanded(false);
            highlightedSearch && setInputValue('');
            props.onClose && props.onClose();
          }}
          overrides={overrides ? mergeOverrides(localOverrides, overrides as Overrides<any>) : localOverrides}
          options={filteredOptions}
          onFocus={(event) => {
            handleFocus();
            props.onFocus && props.onFocus(event);
          }}
          controlRef={inputRef}
        />
        <span ref={mountNodeRef}></span>
      </div>
    </LocaleProvider>
  );
});

export default View;
