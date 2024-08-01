import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';

import { PLACEMENT } from 'baseui/popover';
const Highlighter = require('react-highlight-words');

import meta from '../../meta-data.json';

import { useStyletron } from '../../Themes';
import { Button } from '../Button';
import { FormControl } from '../Form-control';
import { Input } from '../Input';
import { Popover } from '../Popover';
import { Tooltip } from '../Tooltip';

import { IDummyProps } from './types';

import { focusRingOutline } from '../../Themes/base/focusRing';
import { borderColor, borderRadius } from '../../Utilities/utils/Theming';
import FileNumberInputContextMenu from './Components/FileNumberInputContextMenu';
import {
  containerStyleBySize,
  cssStyleBySize,
  iconSize,
  itemFileNumberInputStyling,
  popoverStylesBySize,
} from './styles';
import { MIcon } from '../Icon';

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
 *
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
    listPlacement = PLACEMENT.bottomLeft,
    buttonOverrides,
    popoverMountNode,
    ignoreBoundary,
    buttonClassName,
    popoverProps,
    buttonProps,
    type = 'button',
    arialLabel = 'Enter number',
    actionButtonTooltip = 'Open',
    headerList,
    enableContextMenu = false,
    contextMenuItems,
    errorMessage,
    maxListHeight,
    autofocus,
    defaultValue,
    isErrorRightAligned = false,
    isErrorDisplayedAsOverlay = true,
    ...rest
  } = props;
  const [css]: any = useStyletron();

  const initialDossiers = dossiers;
  const [isListOpen, setIsListOpen] = useState(false);
  const [isInputFocused, setInputFocused] = useState(false);
  const [inputValue, setInputValue] = useState(defaultValue);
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
  const [previousValue, setPreviousValue] = useState('');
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
  const [previousDefaultValue, setPreviousDefaultValue] = useState(defaultValue);

  const [isFilteringOn, setIsFilteringOn] = useState(false);
  /**
   * Used to enable the border of the input or button. Button hover must enable input hover and vice-versa
   */
  const [isHoverActive, setIsHoverActive] = useState(false);

  const spanRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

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
     *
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

  if (defaultValue !== previousDefaultValue) {
    setPreviousDefaultValue(defaultValue);
    setInputValue(defaultValue);
  }

  const updateInputValue = (value) => {
    setInputValue(value);
  };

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
      setInputFocused(true);
    }
  }, [isError, autofocus]);

  const containerFocusStyle = isInputFocused
    ? {
        ...focusRingOutline,
        ...borderRadius('var(--epods--border-radius)'),
      }
    : {};

  const rightCaptionAlignment = isErrorRightAligned
    ? {
        right: '0px',
      }
    : {};

  const filterData = (byBalue) => {
    /**
     * The filtering is applied when:
     * - more than one characters is typed
     * - copy/paste action is done - filtering is off when you paste smth in the input
     */
    if (isFilteringOn || noOfTyping === 0) {
      const newfilteredDossiers = dossiers.filter((dossier) => dossier.toUpperCase().includes(byBalue.toUpperCase()));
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
      setInputFocused(false);
      setIsFilteringOn(false);
      setTypedString('');
      setNoOfTyping(0);
    }
  };

  /**
   * This method must be moved in utils later
   */
  const isKeyPressed = React.useCallback((event: React.KeyboardEvent<HTMLDivElement>, lookFor: string) => {
    if (event.code) {
      return event.code.toLowerCase() === lookFor.toLowerCase();
    }

    if (event.key) {
      return event.key.toLowerCase() === lookFor.toLowerCase();
    }
  }, []);

  const isEnterPressed = React.useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
    return isKeyPressed(event, 'Enter') || isKeyPressed(event, 'NumpadEnter');
  }, []);

  const isArrowUpDownPressed = React.useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
    return isKeyPressed(event, 'ArrowUp') || isKeyPressed(event, 'ArrowDown');
  }, []);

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
      <div data-testid="epo-file-number-input" className="d-inline-flex align-items-center">
        <Popover
          autoFocus={false}
          focusLock={false}
          className={css({
            ...popoverStylesBySize(size),
            maxHeight: maxListHeight || '400px',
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
          onClickOutside={() => {
            setIsListOpen(false);
            setInputFocused(false);
            setInputValue(previousValue);
            setFilteredDossiers(initialDossiers);
            setTypedString('');
            if (onListClose) {
              onListClose();
            }
          }}
          onEsc={() => {
            setIsListOpen(false);
            setInputFocused(false);
            setInputValue(previousValue);
            setFilteredDossiers(initialDossiers);
            setTypedString('');
            if (onListClose) {
              onListClose();
            }
          }}
          inverted
          content={() => (
            <ul
              ref={listRef}
              data-testid="epo-fileinput-recent-list"
              className={'m-0 p-0 ' + css({ listStyleType: 'none' })}
              onClick={(event) => {
                const target = event.target as HTMLLIElement;

                if (target.getAttribute('data-header')) {
                  event.preventDefault();
                  return;
                }

                /**
                 * Hightlight library uses a span inside a li element
                 */
                if (target) {
                  if (target.matches('li')) {
                    setInputValue(target.innerText);
                    setPreviousValue(target.innerText);
                    setIsListOpen(false);
                    setIsContextMenuButtonDisabled(false);
                    if (onItemSelect) {
                      onItemSelect(target.innerText);
                      inputRef.current?.blur();
                      setInputFocused(false);
                      setIsFilteringOn(false);
                      setTypedString('');
                      setNoOfTyping(0);
                    }
                  }

                  if (target.matches('span')) {
                    /**
                     * We have to get the value because of highlight library
                     *
                     * e.g.
                     * <span>
                     * 		<mark class="epo-gsb-gk epo-gsb-gy">EP</mark>
                     * 		<span class="epo-gsb-gz">20177698</span>
                     * </span>
                     *
                     */
                    const parentLI = target.closest('li[data-index]');

                    if (parentLI) {
                      const selectedItem = parentLI?.getAttribute('data-item') as string;

                      setInputValue(selectedItem);
                      setPreviousValue(selectedItem);
                      setIsListOpen(false);
                      setIsContextMenuButtonDisabled(false);
                      if (onItemSelect) {
                        onItemSelect(selectedItem);
                        inputRef.current?.blur();
                        setInputFocused(false);
                        setIsFilteringOn(false);
                        setTypedString('');
                        setNoOfTyping(0);
                      }
                    }
                  }
                }
              }}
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
            </ul>
          )}
          {...popoverProps}
        >
          <div
            ref={ref}
            onKeyDown={(event: React.KeyboardEvent<HTMLDivElement>) => {
              if (isEnterPressed(event)) {
                if (isListOpen) {
                  setInputValue(filteredDossiers[highlightedIndex]);
                  setPreviousValue(filteredDossiers[highlightedIndex]);
                  setFilteredDossiers(initialDossiers);
                  setIsContextMenuButtonDisabled(false);
                  setIsListOpen(false);
                  onInputEnterKeyDownEvent();
                } else {
                  /**
                   * There is no match in the list
                   */
                  if (inputValue) {
                    setPreviousValue(inputValue);
                    onInputEnterKeyDownEvent();
                  }
                }
                return;
              }

              if (isError && !isListOpen && isArrowUpDownPressed(event)) {
                setIsError(false);
                openListAndHighlightTheItem();
              }

              if (isListOpen && isArrowUpDownPressed(event)) {
                if (isKeyPressed(event, 'ArrowUp')) {
                  event.preventDefault();
                }

                setIsError(false);
                setHighlightedIndex(0);

                let newIndex = highlightedIndex + (isKeyPressed(event, 'ArrowDown') ? 1 : -1);
                if (newIndex < 0) {
                  newIndex = filteredDossiers.length - 1;
                }
                if (newIndex >= filteredDossiers.length) {
                  newIndex = 0;
                }

                if (newIndex >= 0 && newIndex < filteredDossiers.length) {
                  setHighlightedIndex(newIndex);
                  setInputValue(filteredDossiers[newIndex]);

                  /**
                   * Scroll when the list is long
                   */
                  const selected = listRef.current?.querySelectorAll('li[data-index]')[newIndex];
                  if (selected) {
                    selected?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }
                }
              }
            }}
            tabIndex={-1}
            className={
              'd-inline-flex ' +
              css({
                ...containerStyleBySize(size),
                ...containerFocusStyle,
              })
            }
          >
            <Input
              size={size}
              error={isError}
              style={{ pointerEvents: 'all' }}
              placeholder={inputPlaceholder}
              aria-label={arialLabel}
              disableFocusRing
              onMouseEnter={() => {
                setIsHoverActive(true);
              }}
              onMouseLeave={() => {
                setIsHoverActive(false);
              }}
              overrides={{
                Root: {
                  style: () => {
                    return {
                      borderTopRightRadius: '0px',
                      borderBottomRightRadius: '0px',
                      borderRight: 'none',
                      borderTopColor: isHoverActive
                        ? 'var(--epods--color-border-active)'
                        : 'var(--epods--color-border)',
                      borderTopStyle: 'solid',
                      borderTopWidth: '1px',
                      borderLeftColor: isHoverActive
                        ? 'var(--epods--color-border-active)'
                        : 'var(--epods--color-border)',
                      borderLeftStyle: 'solid',
                      borderLeftWidth: '1px',
                      borderBottomColor: isHoverActive
                        ? 'var(--epods--color-border-active)'
                        : 'var(--epods--color-border)',
                      borderBottpmStyle: 'solid',
                      borderBottomWidth: '1px',
                      ':hover': {
                        ...borderColor('var(--epods--color-border-active)'),
                      },
                    };
                  },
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

                  setInputFocused(true);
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
                  setInputFocused(false);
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
                setInputValue(value.toUpperCase());
                setTypedString(value.toUpperCase());
              }}
            />
            <Tooltip content={actionButtonTooltip}>
              <Button
                tabIndex={-1}
                aria-label={actionButtonTooltip}
                // There is an issue with the square buttons for mini and compact size.
                // e.g. It has to be applied force-square-height-based class
                // Only default size has a squared shape.
                className={size !== 'default' ? 'force-square-height-based ' : '' + buttonClassName}
                {...rest}
                overrides={{
                  ...buttonOverrides,
                  BaseButton: {
                    style: () => {
                      return {
                        borderColor: isHoverActive ? 'var(--epods--color-border-active)' : 'var(--epods--color-border)',
                      };
                    },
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
                    setInputFocused(false);
                    inputRef.current?.blur();
                    setInputFocused(false);
                    setIsFilteringOn(false);
                    setTypedString('');
                    setNoOfTyping(0);
                  }
                }}
                size={size}
                type={type}
                theme="tertiary"
                shape="last"
                {...buttonProps}
                startEnhancer={<MIcon icon="arrow_forward" size={iconSize(size)} />}
              />
            </Tooltip>
          </div>
        </Popover>
        <span ref={spanRef}></span>
        {enableContextMenu && (
          <FileNumberInputContextMenu
            items={contextMenuItems}
            size={size}
            disabled={isError || isContextMenuButtonDisabled}
          />
        )}
      </div>
    </FormControl>
  );
});
