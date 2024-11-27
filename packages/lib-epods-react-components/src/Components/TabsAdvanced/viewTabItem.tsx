import React, { useState, useEffect, useContext, useRef } from 'react';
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
import type { TOnClick, IMenuItem } from '../Floating-ui/types';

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
  } = tabsContext || {};

  const { item, index, isDragging, isDragOverlay, makeTabVisible } = props;
  const { id, disabled } = item;

  const isActive = activeItemId === id;
  const isTabEditing = currentEditingTab === id;

  const [inputTabName, setInputTabName] = useState(item.name);

  const [css, theme] = useStyletron();

  const inputRef = useRef<HTMLInputElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const tabRef = useRef<HTMLDivElement>(null);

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
      // return activateTab(id, index);
      return activateTab(id);
    }
    return null;
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>) => {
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
      setInputTabName(item.name);
    } else {
      setCurrentEditingTab(undefined);
      item.editName(inputTabName);
    }
    setCurrentEditingTab(undefined);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputTabName(e.target.value);
  };

  const handleInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === 'Tab') {
      handleInputBlur(e);
    }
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
          <span ref={labelRef} className={css(labelStyles(truncateText))} data-testid={`${testId}-input-label`}>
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
          onClick={(e) => e.stopPropagation()}
        >
          {showOptions && dropdownOptions && (
            <FloatingDropdownMenu
              items={getProcessedOptions(item, dropdownOptions) as IMenuItem[]}
              buttonComponent={
                <Button
                  iconBefore="more_vert"
                  size="compact"
                  aria-label="Tab options"
                  theme="tertiary-phantom"
                  className={css(dropdownButtonStyles)}
                />
              }
              // @ts-ignore
              onClick={(event, selectedItem) => {
                if (event.item.actionId === RENAME_ACTION) {
                  setTimeout(() => {
                    setCurrentEditingTab(id);
                    makeTabVisible();
                  }, 200);
                } else if (onDropdownAction) {
                  onDropdownAction(event, id);
                }
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default TabItem;
