import React, { useState, useEffect, useContext, useRef, SyntheticEvent } from 'react';
import { TabsContext } from '.';
import { Input } from '..';
import { useStyletron } from 'baseui';
import { FloatingDropdownMenu } from '../Floating-ui';
import { Button } from '../Button';
import {
  labelStyles,
  inputContainerStyles,
  dropdownButtonContainerStyles,
  dropdownButtonStyles,
  inputFieldStyles,
  TabItemStyles,
} from './styles';
import {
  SESS_TITLE_MAX_LEN,
  testId,
  RENAME_ACTION,
  DIRECTION_LEFT,
  DIRECTION_RIGHT,
  TAB_ITEM_TEST_ID,
} from './constants';
import { getProcessedOptions } from './utils';
import { TabItemProps } from './types';
import type { IMenuItem } from '../Floating-ui/types';

const TabItem = (props: TabItemProps) => {
  const tabsContext = useContext(TabsContext);

  const {
    items,
    onDropdownAction,
    size,
    truncateText,
    showOptions,
    controlsOnDisabledTabs,
    activateTab,
    allowEdit,
    currentEditingTab,
    setCurrentEditingTab,
    dropdownOptions,
    activeItemId,
    phantom,
    className,
    dropdownStylesOverrides,
  } = tabsContext || {};

  const { item, index, isDragging, isDragOverlay, makeTabVisible } = props;
  const { id, disabled } = item;

  const isActive = activeItemId === id;
  const isTabEditing = currentEditingTab === id;

  const itemEditName = typeof item.name === 'string' ? item.name : '';

  const [inputTabName, setInputTabName] = useState(itemEditName);
  const [callToClose, setCallToClose] = useState<SyntheticEvent | null>(null);

  const [css, theme] = useStyletron();

  const inputRef = useRef<HTMLInputElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const tabRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: React.MouseEvent | React.KeyboardEvent) => {
    if (isActive && e.target && (e.target === labelRef.current || e.target === tabRef.current)) {
      if (allowEdit) {
        setCurrentEditingTab(id);
        makeTabVisible();
      }
    }
    e.preventDefault();
    e.stopPropagation();
    if (isActive && allowEdit) {
      setCurrentEditingTab(id);
      makeTabVisible();
    } else if (!disabled && activateTab) {
      // Pass index + 1 to work in Ansera
      return activateTab(id, index + 1);
    }
    return null;
  };

  const handleInputBlur = (
    e:
      | React.FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>
      | React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const element = (e as React.FocusEvent<HTMLInputElement>).relatedTarget;
    if (
      element &&
      element instanceof HTMLElement &&
      element.hasAttribute('aria-label') &&
      element.getAttribute('aria-label') === 'Clear'
    ) {
      return;
    }
    if (inputTabName === '') {
      setInputTabName(itemEditName);
    } else {
      setCurrentEditingTab(undefined);
      item.editName?.(inputTabName);
    }
    setCurrentEditingTab(undefined);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInputTabName(e.target.value);
  };

  const handleInput = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      handleInputBlur(e);
    }
  };

  const handleDropdownInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
  };

  useEffect(() => {
    if (isTabEditing && inputRef.current) {
      inputRef.current.focus({ preventScroll: true });
    }
  }, [isTabEditing]);

  return (
    <div
      onClick={handleClick}
      className={`${css(TabItemStyles({ isActive, disabled, isDragging, isDragOverlay, phantom, theme, isTabEditing }))} ${className || ''}`}
      ref={tabRef}
      data-testid={TAB_ITEM_TEST_ID}
    >
      <div className={css(inputContainerStyles(size || 'default'))} data-testid={`${testId}-input-container`}>
        {isTabEditing ? (
          <Input
            value={inputTabName}
            size="mini"
            maxLength={SESS_TITLE_MAX_LEN}
            autoFocus={false}
            onChange={handleNameChange}
            clearable={true}
            inputRef={inputRef}
            onBlur={handleInputBlur}
            onKeyDown={handleInput}
            id={`${testId}-input-${id}`}
            clearTooltipPlacement={index === items.length ? DIRECTION_LEFT : DIRECTION_RIGHT}
            className={css(inputFieldStyles(truncateText || false))}
          />
        ) : (
          <span
            ref={labelRef}
            className={css(labelStyles(truncateText, allowEdit, isActive, isDragOverlay))}
            data-testid={`${testId}-input-label`}
          >
            {item.name}
          </span>
        )}
      </div>

      {isTabEditing ? (
        <></>
      ) : (
        <div
          className={css(
            dropdownButtonContainerStyles(isActive, isTabEditing, disabled, controlsOnDisabledTabs, showOptions)
          )}
          onMouseDown={handleDropdownInteraction}
          onTouchStart={handleDropdownInteraction}
          onClick={handleDropdownInteraction}
          onKeyDown={(e) => e.shiftKey && e.key === 'Tab' && setCallToClose(e)}
        >
          {showOptions && dropdownOptions && (
            <FloatingDropdownMenu
              items={getProcessedOptions(item, dropdownOptions) as IMenuItem[]}
              stylesOverrides={dropdownStylesOverrides?.dotMenu}
              buttonComponent={
                <Button
                  ref={buttonRef}
                  iconBefore="more_vert"
                  size="compact"
                  aria-label="Tab options"
                  theme="tertiary-phantom"
                  className={css(dropdownButtonStyles)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.code === 'Space') {
                      e.stopPropagation();
                      e.preventDefault();
                      // Click programatically on the button since something catches the click
                      buttonRef?.current?.click();
                    }
                  }}
                />
              }
              // @ts-ignore
              onClick={(event, selectedItem) => {
                if (event.item.actionId === RENAME_ACTION) {
                  setCurrentEditingTab(id);
                  /* The setter works the first time, but for some reason, it is needed to trigger the 
                    setter twice in parallel, otherwise, the setter won't work after selecting varous tabs */
                  // in viewTabItem.tsx works without the fix
                  setTimeout(() => {
                    setCurrentEditingTab(id);
                  }, 0);
                  makeTabVisible();
                } else if (onDropdownAction) {
                  onDropdownAction(event, id);
                }

                if (!event.item.subItems) {
                  setCallToClose(event);
                }
              }}
              callToClose={callToClose}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default TabItem;
