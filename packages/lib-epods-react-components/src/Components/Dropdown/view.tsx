import { mergeOverrides } from 'baseui';
import { Option } from 'baseui/select';
import MultiValue from 'baseui/select/multi-value';
import SelectComponent from 'baseui/select/select-component';
import SingleValue from 'baseui/select/value';
import React, { useState } from 'react';
import { LocaleProvider, useStyletron } from '../../Themes';
import { localeDropdown } from './i18n';
import { overrides as customOverrides } from './overrides';
import { presets } from './presets';
import { OptionLabel } from './styles';
import { IDummyProps } from './types';

/**
 * Used to use the expected ref - to be removed when we update bseui library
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
  } = props;

  const [css] = useStyletron();
  const [isExpanded, setIsExpanded] = useState<boolean>(!!startOpen);
  const combinedRef = useCombinedRefs(ref, ref?.current);
  const mountNodeRef = React.useRef<HTMLSpanElement>(null);

  const containsNode = React.useCallback((parent: HTMLElement, child: HTMLElement) => {
    return child && parent && parent.contains(child);
  }, []);

  React.useEffect(() => {
    const localRef: any = combinedRef.current;
    if (localRef) {
      const handleTouchOutside = (event: TouchEvent) => {
        const target = event.composedPath()[0] as HTMLElement;

        if (containsNode(localRef.dropdown.current, target)) return;

        if (!containsNode(localRef.anchor.current, target)) {
          /**
           * There is no need to reset the input value
           * https://github.com/uber/baseweb/blob/8d2f903d34c52200603699b2d3c8132e53a990b4/src/select/select-component.js#L187
           * */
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

  const localOverrides = customOverrides(props, isExpanded, positive, icon, css, mountNodeRef, combinedRef);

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
        />
        <span ref={mountNodeRef}></span>
      </div>
    </LocaleProvider>
  );
});
