import React, { useState, useEffect, useContext, useRef } from 'react';
import { TabsContext } from '../..';
import { SessionTab } from '../SessionTab/SessionTab';
import { Input } from '../../../../../Components';
import { useStyletron } from 'baseui';
import { focusRingInset } from '../../../../../Themes/base/focusRing';
import { FloatingDropdownMenu } from '../../../../Floating-ui/Components/FloatingDropdownMenu';
import { Button } from '../../../../Button';
import { TabMenuButtonProps, TabItem } from 'src/Components/TabsAdvanced/types';

const SESS_TITLE_MAX_LEN = 35;
const testId = 'session-tabs-menu';

const TabMenuButton = ({
  id,
  isDragging,
  isDragOverlay,
}) => {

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
  } = tabsContext || {};

  const item = items?.find((item: TabItem) => item?.id === id);
  const index = items?.indexOf(id);
  const { disabled: isDisabled } = item;

  const isActive = activeItemId === id;
  const isTabEditing = currentEditingTab === id

  const [inputTabName, setInputTabName] = useState(item?.name);


  const [css] = useStyletron();

  const inputRef = useRef<HTMLInputElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const tabRef = useRef<HTMLDivElement>(null);



  const handleClick = (e: React.MouseEvent | React.KeyboardEvent) => {
    if (isActive && e.target && (e.target === labelRef.current || e.target === tabRef.current)) {
      if (allowEdit) {
        setCurrentEditingTab(id);
        // makeTabVisible(); TODO
      }
    }
    e.preventDefault();
    e.stopPropagation();
    if (isActive && allowEdit) {
      setCurrentEditingTab(id);
      // makeTabVisible(); TODO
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
      console.log("return")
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
    <SessionTab
      isActive={isActive}
      isDisabled={isDisabled}
      isDragging={isDragging}
      onClick={handleClick}
      ref={tabRef}
      edit={isTabEditing}
      isDragOverlay={isDragOverlay}
    >
      <div
        className={css({
          fontFamily: 'var(--epods--font-base-semibold)',
          fontSize: size === 'default' ? 'var(--epods--font-size-c5)' : 'var(--epods--font-size-c6)',
          lineHeight: 'var(--epods--line-height-c6)',
          width: 'inherit',
          cursor: 'inherit',
          div: {
            paddingRight: 0,
          },
        })}
        data-testid={`${testId}-input-container`}
      >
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
            className={css({ maxWidth: truncateText ? '150px' : undefined })}
          />
        ) : (
          <span
            ref={labelRef}
            className={css({
              display: 'block',
              userSelect: 'none',
              overflow: 'hidden',
              textOverflow: truncateText ? 'ellipsis' : undefined,
              maxWidth: truncateText ? '150px' : undefined,
              width: 'auto',
            })}
            data-testid={`${testId}-input-label`}
          >
            {item?.name}
          </span>
        )}
      </div>

      {isTabEditing ? (
        <></>
      ) : (
        <div
          className={css({
            display:
              ((isActive && !isTabEditing) || (isDisabled && controlsOnDisabledTabs)) && showOptions ? 'flex' : 'none',
            marginLeft: '4px',
          })}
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
                className={css({
                  aspectRatio: '1 / 1 !important',
                  minWidth: 'unset !important',
                  overflow: 'hidden',
                  width: '18px !important',
                  ':focus': focusRingInset,
                })}
              />
            }
            onClick={(e: any) => {
              if (e?.item.actionId === 'rename') {
                setCurrentEditingTab(id);
              } else {
                onDropdownAction && onDropdownAction(e, id);
              }
            }}
          />
        </div>
      )}
    </SessionTab>
  );
};

export default TabMenuButton;
