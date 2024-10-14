import React, { useState, useEffect, useContext, useRef } from 'react';
import { TabsContext } from '../..';
import { SessionTab } from '../SessionTab/SessionTab';
import { Input } from '../../../../../Components';
import { useStyletron } from 'baseui';
import { FloatingDropdownMenu } from '../../../../Floating-ui/Components/FloatingDropdownMenu';
import { Button } from '../../../../Button';
import { TabMenuButtonProps, TabItem } from '../../../types';
import {
  labelStyles,
  inputContainerStyles,
  dropdownButtonContainerStyles,
  dropdownButtonStyles,
  inputFieldStyles,
  sessionTabStyles,
} from '../../../styles';
import { SESS_TITLE_MAX_LEN, testId } from '../../../constants';

const TabMenuButton = ({ id, isDragging, isDragOverlay, makeTabVisible }) => {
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

  const item = items?.find((item: TabItem) => item?.id === id);
  const index = items?.indexOf(id);
  const { disabled: isDisabled } = item;

  const isActive = activeItemId === id;
  const isTabEditing = currentEditingTab === id;

  const [inputTabName, setInputTabName] = useState(item?.name);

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
    } else if (!isDisabled && activateTab) {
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
      setInputTabName(item?.name);
    } else {
      setCurrentEditingTab(undefined);
      item.editName(inputTabName);
    }
    setCurrentEditingTab(undefined);
  };

  const handleNameChange = (e: any) => {
    setInputTabName(e.target.value);
  };

  const handleInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === 'Tab') {
      handleInputBlur(e);
    }
  };

  const getProcessedDropdownOptions = () => {
    if (!showOptions) return undefined;

    const prependOptions = item?.prependPopoverOptions
      ? [...item.prependPopoverOptions, { separator: true, disabled: true }]
      : [];

    const appendOptions = item?.appendPopoverOptions
      ? [{ separator: true, disabled: true }, ...item.appendPopoverOptions]
      : [];

    return [...prependOptions, ...dropdownOptions, ...appendOptions];
  };

  useEffect(() => {
    if (isTabEditing && inputRef.current) {
      inputRef.current.focus({ preventScroll: true });
    }
  }, [isTabEditing]);

  return (
    <div
      onClick={handleClick}
      className={`${css(sessionTabStyles({ isActive, isDisabled, isDragging, isDragOverlay, phantom, theme, isTabEditing }))} ${className || ''}`}
      ref={tabRef}
      data-testid="session-tabs-tab"
    >
      <div className={css(inputContainerStyles(size))} data-testid={`${testId}-input-container`}>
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
            clearTooltipPlacement={index === items?.length ? 'left' : 'right'}
            className={css(inputFieldStyles(truncateText))}
          />
        ) : (
          <span ref={labelRef} className={css(labelStyles(truncateText))} data-testid={`${testId}-input-label`}>
            {item?.name}
          </span>
        )}
      </div>

      {isTabEditing ? (
        <></>
      ) : (
        <div
          className={css(
            dropdownButtonContainerStyles(isActive, isTabEditing, isDisabled, controlsOnDisabledTabs, showOptions)
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <FloatingDropdownMenu
            items={getProcessedDropdownOptions()}
            buttonComponent={
              <Button
                iconBefore="more_vert"
                size="compact"
                aria-label="Tab options"
                theme="tertiary-phantom"
                className={css(dropdownButtonStyles)}
              />
            }
            onClick={(e: any) => {
              if (e?.item.actionId === 'rename') {
                setCurrentEditingTab(id);
                makeTabVisible()
              } else {
                onDropdownAction && onDropdownAction(e, id);
              }
            }}
          />
        </div>
      )}
    </div>
  );
};

export default TabMenuButton;
