import React, { FocusEvent, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useSetInputValue } from '../../Utilities/hooks/useSetInputValue';
import { PLACEMENT } from 'baseui/popover';
const Highlighter = require('react-highlight-words');

import meta from '../../meta-data.json';

import { useStyletron } from '../../Themes';
import { Button } from '../Button';
import { FormControl } from '../Form-control';
import { Input } from '../Input';
import { Popover } from '../Popover';
import { Tooltip } from '../Tooltip';
import { DropdownTrigger } from './components/DropdownTrigger';
import { DropdownMenuList } from './components/DropdownMenuList';
import {
  processEnterSelection,
  processArrowNavigation,
  isKeyPressed,
  isEnterPressed,
  isArrowUpDownPressed,
} from './helpers/helpers';
import { IDummyProps, PopoverMenuRef, KeyboardActionContext } from './types';

import { focusRingOutline } from '../../Themes/base/focusRing';
import { borderRadius } from '../../Utilities/utils/Theming';
import {
  borderRadiusContainer,
  containerMaxWithBySize,
  cssStyleBySize,
  getBaseButtonStyle,
  getInputStyle,
  itemFileNumberInputStyling,
  popoverStylesBySize,
} from './styles';
import FileNumberInputContextMenu from './components/FileNumberInputContextMenu';

/**
 * Behaviour:
 *
 * List is open onFocus, onChange, onClick (case of error state) or using Arrow up/down
 * The cursor has to stay always in the input
 * The highlight item is not always done (see below)
 * 	- no highlight (-1) when there is an empty string
 *  - highlight is done when there is a match and an input value
 *  - Arrow down will highlight the 1st item of the list then another key down move down
 * Filtering (ON/OFF) is not always activ (filter the items list based on input match)
 *  - Enabled (ON) on copy/paste action (see noOftypings variable)
 * 	- Enabled (ON) on 1st typing in input
 * 	- Disabled (OFF) when any of onListClose, onItemSelect, onInputSelect is called
 * 	- List must be open in case of initial list being empty. The data comes after then list is open automatically if the input has the focus
 * Elements are bold depending on the input match. No bold is applied if the input is empty
 * Added 09.01.2025
 *  - Fill the input with previous submitted (click on Open, enter on item) value when types a value that doesn't match and clicks outside
 * Added 17.09.25
 *  - Add value property within onChange and preserveInputOnBlur support to FileNumberInput
 */

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const {
    dossiers,
    size = 'default',
    inputPlaceholder = 'Enter number',
    onListOpen,
    onListClose,
    onItemSelect,
    onInputSelect,
    onButtonClick,
    onBlur,
    listPlacement = PLACEMENT.bottomLeft,
    buttonOverrides,
    popoverMountNode,
    ignoreBoundary,
    buttonClassName,
    popoverProps,
    buttonProps,
    type = 'button',
    arialLabel = 'Enter number',
    ariaLabel = 'Enter number',
    actionButtonTooltip = 'Open',
    headerList,
    enableContextMenu = false,
    contextMenuItems,
    errorMessage,
    maxHeightList,
    inputWidth,
    autofocus,
    defaultValue,
    isErrorRightAligned = false,
    isErrorDisplayedAsOverlay = true,
    value,
    onChange,
    preserveInputOnBlur = false,
    iconBefore,
    ...rest
  } = props;
  const [css]: any = useStyletron();

  const initialDossiers = dossiers;
  const [isListOpen, setIsListOpen] = useState(false);
  // Revisit the logic here
  const [isInputFocused] = useState(false);
  /**
   * Necessary for bold string
   * Request: Don't bold while arrow down/up is pressed
   */
  const [typedString, setTypedString] = useState('');
  /**
   * Used for filtered dossiers
   */
  const [filteredDossiers, setFilteredDossiers] = useState(initialDossiers);
  /**
   * Used for highligting ther index in the list.
   * It is not always applied based on match
   */
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  /**
   * Used to fill the input when
   * 	- on click outisde is clicked
   * 	- Esc key is done
   */
  const [isContextMenuButtonDisabled, setIsContextMenuButtonDisabled] = useState(!!errorMessage);
  /**
   * Used to avoid useEffect and to restore the list once the dossier is loaded
   */
  const [previousDossiers, setPreviousDossiers] = useState<string[]>([]);
  /**
   * Used to id there a copy/paste action
   */
  const [noOfTyping, setNoOfTyping] = useState(0);

  const [isError, setIsError] = useState(!!errorMessage);
  const [previousErrorMessage, setPreviousErrorMessage] = useState(errorMessage || '');

  const [isFilteringOn, setIsFilteringOn] = useState(false);
  /**
   * Used to enable the border of the input or button. Button hover must enable input hover and vice-versa
   */
  const [isHoverActive, setIsHoverActive] = useState(false);

  const {
    displayValue: inputValue = '',
    updateInputValue,
    commitPreviousValue,
    previousValue,
  } = useSetInputValue({
    value,
    defaultValue,
    onChange,
    preserveInputOnBlur,
  });

  const spanRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const moreActionsPopoverRef = useRef<PopoverMenuRef>(null);

  /**
   * All these for props changes
   */
  if (errorMessage && previousErrorMessage !== errorMessage) {
    setIsError(true);
    setPreviousErrorMessage(errorMessage);
  }

  if (initialDossiers !== previousDossiers) {
    /**
     * Use case: the list must be open if new data comes and initially there was no data in list
     * 	- If new data has no list then we don't display it. Otherwise, we display it.
     */
    if (isInputFocused && previousDossiers.length === 0 && !isListOpen) {
      if (initialDossiers.length > 0) {
        setIsListOpen(true);
      } else {
        setIsListOpen(false);
      }
    }

    setFilteredDossiers(initialDossiers);
    setPreviousDossiers(initialDossiers);
  }
  /**
   * Used for updating the value from parent component
   * (e.g. loading backend call is done and input has to be reset)
   */
  useImperativeHandle(ref, () => ({
    updateInputValue,
  }));

  useEffect(() => {
    if (isError || autofocus) {
      inputRef.current?.focus();
    }
  }, [isError, autofocus]);

  const containerFocusStyle = {
    ...focusRingOutline,
    ...borderRadius('var(--epods--border-radius)'),
  };

  const rightCaptionAlignment = isErrorRightAligned
    ? {
        right: '0px',
      }
    : {};

  const filterData = (byValue) => {
    /**
     * The filtering is applied when:
     * - more than one characters is typed
     * - copy/paste action is done - filtering is off when you paste smth in the input
     */
    if (isFilteringOn || noOfTyping === 0) {
      const newfilteredDossiers = dossiers.filter((dossier) => dossier.toUpperCase().includes(byValue.toUpperCase()));
      setFilteredDossiers(newfilteredDossiers);
      if (newfilteredDossiers.length <= 0) {
        setIsListOpen(false);
      }
    } else {
      setFilteredDossiers(initialDossiers);
    }
  };

  const openListAndHighlightTheItem = () => {
    /**
     * Open the list
     * Highlight the match item if input has data or not
     */
    if (!isListOpen) {
      setIsListOpen(() => {
        if (moreActionsPopoverRef.current !== null) {
          moreActionsPopoverRef.current.closeMoreActionsPopover();
        }

        setHighlightedIndex(-1);
        setNoOfTyping(0);

        if (!inputValue) {
          if (dossiers.length <= 0) {
            return false;
          }
          setHighlightedIndex(-1);
        } else {
          if (dossiers.length <= 0) {
            return false;
          }

          const hindex = dossiers.findIndex((dossier) => dossier.toUpperCase().includes(inputValue.toUpperCase()));
          setHighlightedIndex(hindex);
        }

        return true;
      });
    }
  };

  const onInputEnterKeyDownEvent = () => {
    setPreviousErrorMessage('');
    if (inputValue && onInputSelect) {
      onInputSelect(inputValue);
      inputRef.current?.blur();
      setIsFilteringOn(false);
      setTypedString('');
      setNoOfTyping(0);
      /**
       * Keep the previous value for onClickOutside
       */
      commitPreviousValue(inputValue);
    }
  };

  const onClosePopoverList = () => {
    setIsListOpen(false);
    updateInputValue(previousValue);
    setFilteredDossiers(initialDossiers);
    setTypedString('');
    if (onListClose) {
      onListClose();
    }
  };

  const handleSelectListItem = (value: string) => {
    updateInputValue(value);
    commitPreviousValue(value);
    setIsListOpen(false);
    setIsContextMenuButtonDisabled(false);

    if (onItemSelect) {
      onItemSelect(value);
      inputRef.current?.blur();
      setIsFilteringOn(false);
      setTypedString('');
      setNoOfTyping(0);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    // Bundle the current state and actions into the context object pattern
    const keyboardContext: KeyboardActionContext = {
      state: {
        isListOpen,
        inputValue,
        filteredDossiers,
        highlightedIndex,
        initialDossiers,
        isError,
      },
      refs: {
        listRef,
      },
      actions: {
        updateInputValue,
        commitPreviousValue,
        setFilteredDossiers,
        setIsContextMenuButtonDisabled,
        setIsListOpen,
        onInputEnterKeyDownEvent,
        setIsError,
        openListAndHighlightTheItem,
        setHighlightedIndex,
        isKeyPressed,
      },
    };

    if (isEnterPressed(event)) {
      processEnterSelection(keyboardContext);
      return;
    }

    if (isArrowUpDownPressed(event)) {
      processArrowNavigation(event, keyboardContext);
      return;
    }
  };

  return (
    <FormControl
      className={css({ margin: '0px' })}
      isCaptionOverlay={isErrorDisplayedAsOverlay}
      caption={isError ? errorMessage : null}
      error={isError}
      size={size}
      overlayCaptionMinWidth="100px"
      overlayCaptionMaxWidth="400px"
      overrides={{
        ControlContainer: {
          style: () => {
            return {
              marginBottom: '0px',
              /**
               * The input is variable. We need to increase the width in case of context menu disabled
               */
              width: inputWidth || (enableContextMenu ? popoverStylesBySize(size) : containerMaxWithBySize(size)),
            };
          },
        },
        Caption: {
          style: () => ({
            ...rightCaptionAlignment,
            maxWidth: '400px',
          }),
        },
      }}
      {...{
        'data-epo': `epo-file-number-input-${meta.version}`,
        part: `epo-file-number-input-${meta.version}`,
      }}
    >
      <div data-testid="epo-file-number-input" className="d-inline-flex align-items-center w-100">
        <Popover
          autoFocus={false}
          focusLock={false}
          className={css({
            maxHeight: maxHeightList || '400px',
            overflowY: 'auto',
            padding: '0px',
            marginTop: 'var(--epods--space-inset-s)',
            top: '10px',
          })}
          overrides={{
            Body: {
              style: {
                boxShadow: 'var(--epods--box-shadow-third-bottom)',
                ...borderRadius('var(--epods--border-radius)'),
                width: inputWidth ? '100%' : popoverStylesBySize(size),
                color: 'red',
              },
            },
          }}
          showArrow={false}
          placement={listPlacement}
          mountNode={popoverMountNode || spanRef.current}
          ignoreBoundary={ignoreBoundary}
          isOpen={isListOpen}
          popoverMargin={8}
          size={size}
          onClickOutside={onClosePopoverList}
          onEsc={onClosePopoverList}
          inverted
          content={() => (
            <DropdownMenuList
              ref={listRef}
              onItemClick={handleSelectListItem}
              className={'m-0 p-0 ' + css({ listStyleType: 'none' })}
            >
              {headerList && (
                <li
                  key="recent-file-key"
                  data-header="header-list"
                  tabIndex={-1}
                  className={
                    `px-s py-xxs text-muted ` +
                    css({
                      ...cssStyleBySize(size),
                      cursor: 'default',
                    })
                  }
                >
                  {headerList}
                </li>
              )}

              {filteredDossiers.map((dossier, index) => {
                return (
                  <li
                    key={dossier}
                    data-index={index}
                    data-item={dossier}
                    tabIndex={-1}
                    className={
                      'px-s py-xxs ' +
                      css({
                        backgroundColor: highlightedIndex === index ? 'var(--epods--color-bg-active)' : 'transparent',
                        ...cssStyleBySize(size),
                        ...itemFileNumberInputStyling,
                        cursor: 'pointer',
                        outline: '1px solid transparent',
                        outlineOffset: '-1px',
                      })
                    }
                  >
                    {/* The highlight should be done only when input has value */}
                    {typedString ? (
                      <Highlighter
                        highlightClassName={css({
                          fontFamily: `var(--epods--font-base)`,
                          background: 'transparent',
                        })}
                        unhighlightClassName={css({
                          fontFamily: `var(--epods--font-base-bold)`,
                        })}
                        searchWords={[typedString]}
                        autoEscape
                        textToHighlight={dossier}
                      />
                    ) : (
                      dossier
                    )}
                  </li>
                );
              })}
            </DropdownMenuList>
          )}
          {...popoverProps}
        >
          <DropdownTrigger
            ref={ref}
            handleBlur={(event: FocusEvent<HTMLDivElement>) => {
              if (onBlur) {
                onBlur(event, inputValue);
              }
            }}
            handleKeyDown={handleKeyDown}
            className={
              'd-inline-flex w-100 ' +
              css({
                ':focus-within': {
                  ...containerFocusStyle,
                },
                ...borderRadiusContainer,
              })
            }
          >
            <Input
              size={size}
              error={isError}
              iconBefore={iconBefore}
              style={{ pointerEvents: 'all' }}
              placeholder={inputPlaceholder}
              aria-label={ariaLabel || arialLabel}
              disableFocusRing
              onMouseEnter={() => {
                setIsHoverActive(true);
              }}
              onMouseLeave={() => {
                setIsHoverActive(false);
              }}
              overrides={{
                Root: {
                  style: () => getInputStyle(isHoverActive),
                },
              }}
              inputRef={inputRef}
              onFocus={(event) => {
                if (!isError) {
                  /**
                   * Select all the text in input
                   */
                  const target = event.target;
                  target.select();

                  openListAndHighlightTheItem();

                  /**
                   * Input value is set filter has to be done
                   */
                  if (isFilteringOn && inputValue && inputValue.length > 0) {
                    filterData(inputValue);
                  }
                }
              }}
              onClick={() => {
                if (isError) {
                  setIsError(false);
                  openListAndHighlightTheItem();
                }
                /**
                 * Input value is set filter has to be done
                 */
                if (isFilteringOn && inputValue && inputValue.length > 0) {
                  filterData(inputValue);
                }
              }}
              onKeyDown={(event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                if (event.key === 'Tab') {
                  setIsListOpen(false);
                }
              }}
              value={inputValue}
              onChange={(event) => {
                const {
                  target: { value },
                } = event;

                setIsError(false);
                setIsContextMenuButtonDisabled(true);
                setIsFilteringOn(() => {
                  filterData(value);
                  return true;
                });

                openListAndHighlightTheItem();
                filterData(value);
                setNoOfTyping(noOfTyping + 1);
                updateInputValue(value.toUpperCase());
                setTypedString(value.toUpperCase());
              }}
            />
            <Tooltip content={actionButtonTooltip}>
              <span>
                <Button
                  tabIndex={-1}
                  aria-label={actionButtonTooltip}
                  aria-expanded={isListOpen}
                  // There is an issue with the square buttons for mini and compact size.
                  // e.g. It has to be applied force-square-height-based class
                  // Only default size has a squared shape.
                  className={size !== 'default' ? 'force-square-height-based ' : '' + buttonClassName}
                  {...rest}
                  overrides={{
                    ...buttonOverrides,
                    BaseButton: {
                      style: () => getBaseButtonStyle(isHoverActive),
                      props: {
                        onMouseEnter: () => {
                          setIsHoverActive(true);
                        },
                        onMouseLeave: () => {
                          setIsHoverActive(false);
                        },
                      },
                    },
                  }}
                  onClick={() => {
                    if (inputValue && onButtonClick) {
                      onButtonClick(inputValue);
                      setPreviousErrorMessage('');
                      setIsListOpen(false);
                      inputRef.current?.blur();
                      setIsFilteringOn(false);
                      setTypedString('');
                      setNoOfTyping(0);
                      commitPreviousValue(inputValue);
                    } else {
                      inputRef.current?.focus();
                      openListAndHighlightTheItem();
                    }
                  }}
                  size={size}
                  type={type}
                  theme="tertiary"
                  shape="last"
                  {...buttonProps}
                  iconBefore="arrow_forward"
                />
              </span>
            </Tooltip>
          </DropdownTrigger>
        </Popover>
        <span ref={spanRef}></span>
        {enableContextMenu && (
          <FileNumberInputContextMenu
            items={contextMenuItems}
            size={size}
            disabled={isError || isContextMenuButtonDisabled}
            ref={moreActionsPopoverRef}
          />
        )}
      </div>
    </FormControl>
  );
});
