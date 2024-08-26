import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useStyletron } from 'styletron-react';
import TabMenuButton from '../TabMenuButton/TabMenuButton';
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCorners,
  ScreenReaderInstructions,
  UniqueIdentifier,
  DragOverlay,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';
import { restrictToHorizontalAxis } from '@dnd-kit/modifiers';
import { CSS } from '@dnd-kit/utilities';
import { ContextMenu, ContextMenuItem, useContextMenu } from '../../../../Contextmenu-next';
import { List } from '../../../../List';
import ReactFocusLock from 'react-focus-lock';
import { RecursiveSubMenu, FloatingDropdownMenu, FloatingListMenu, FloatingContextMenu } from '../../../../Dropdown-button-floating-PoC/Components/FloatingDropdownMenu'

const testId = 'session-tabs';

interface PopoverOptions {
  icon: boolean | undefined;
  id: string | undefined;
  label: string;
  subList: PopoverOptions | undefined;
  actionId: string | undefined;
}

interface ItemType {
  appendPopoverOptions: [PopoverOptions];
  prependPopoverOptions: [PopoverOptions];
  disabled: boolean;
  editName: () => void;
  id: string;
  name: string;
}

const _TabMenu = (props) => {
  const activationConstraint = {
    distance: 1,
  };

  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint,
  });

  const touchSensor = useSensor(TouchSensor, {
    activationConstraint,
  });

  const keyboardCodes = {
    start: ['Space'],
    cancel: ['Escape'],
    end: ['Space'],
  };

  const keyboardSensor = useSensor(KeyboardSensor, {
    keyboardCodes,
    coordinateGetter: sortableKeyboardCoordinates,
  });

  const sensors = useSensors(mouseSensor, touchSensor, keyboardSensor);

  function handleDragStart(event) {
    const activeElement = document.activeElement as HTMLElement;
    if (activeElement && typeof activeElement.blur === 'function') {
      activeElement.blur();
    }
    props.setActiveDndId(event.active.id);
  }

  const handleDragOver = (event) => {
    const activeId = event.active.id;
    const overId = event.over?.id;

    if (overId && activeId !== overId) {
      const { items, swapSession } = props;

      const oldIndex = items.findIndex((item) => item.id === activeId);
      const newIndex = items.findIndex((item) => item.id === overId);

      swapSession(oldIndex, newIndex);
    }
  };

  const handleDragEnd = () => {
    props.setActiveDndId(null);
    props.updateNavState();
  };

  const {
    items,
    activeItemId,
    activateTab,
    listRef,
    onTabRenamed,
    dropdownOptions,
    contextMenuOptions,
    onDropdownAction,
    allowEdit,
    allowDnd,
    popoverRef,
    phantom,
    size,
    contextMenuOnlyOnActive,
    truncateText,
    showOptions,
    makeTabVisible,
    className,
    controlsOnDisabledTabs,
  } = props;

  const screenReaderInstructions: ScreenReaderInstructions = {
    draggable: `
		  To pick up a sortable item, press the space bar.
		  While sorting, use the arrow keys to move the item.
		  Press space again to drop the item in its new position, or press escape to cancel.
		`,
  };

  const [currentContextMenuItem, setCurrentContextMenuItem] = useState<ItemType | undefined>(undefined);
  const [currentEditingTab, setCurrentEditingTab] = useState<string | undefined>(undefined);
  const [callToClose, setCallToClose] = useState(false);

  const { menuProps, onContextMenu, closeContextMenu } = useContextMenu({ onShow, onHide });

  function onShow() {
    setCallToClose(!callToClose);
  }
  function onHide() {
    setCurrentContextMenuItem(undefined);
  }

  const handleContextMenu = (e: any) => {
    if (!(contextMenuOptions?.length ?? dropdownOptions?.length)) {
      return;
    } else {
      // Find the li item to get the id
      const closestLi = e.target.closest('li');
      if (closestLi) {
        const itemId = closestLi.getAttribute('data-key');
        if (contextMenuOnlyOnActive && itemId !== activeItemId) {
          return;
        }
        setCurrentContextMenuItem(items.find((item) => item.id === itemId));
        onContextMenu(e);
      }
    }
  };

  return (
    <DndContext
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      sensors={sensors}
      modifiers={[restrictToHorizontalAxis]}
      collisionDetection={closestCorners}
      accessibility={{
        screenReaderInstructions,
      }}
    >
      <SortableContext strategy={horizontalListSortingStrategy} items={items.map((item) => item.id)}>
        <div
          style={{
            display: 'inline-block',
          }}
          data-testid={`${testId}-dropbox`}
        >
          <ul
            style={{
              overflow: currentEditingTab === undefined ? 'clip' : undefined,
              height: '100%',
              display: 'inline-block',
              listStyleType: 'none',
              listStylePosition: 'outside',
              margin: '0',
              padding: '0',
              whiteSpace: 'nowrap',
              pointerEvents: 'all',
              borderTop: `2px solid var(--epods--color-bg${!phantom && '-secondary'})`,
              borderBottom: `2px solid var(--epods--color-bg${!phantom && '-secondary'})`,
              borderLeft: `1px solid var(--epods--color-bg${!phantom && '-secondary'})`,
              borderRight: `1px solid var(--epods--color-bg${!phantom && '-secondary'})`,
            }}
            ref={listRef}
            role="tablist"
            data-name="sessions"
            data-testid={`${testId}-list`}
            // TODO: Fix "aria-labelledby" accesibility issues
            // aria-labelledby="tablist-1"
          >
            {items?.map((item, index) => {
              return (
                <TabMenuRenderer
                  tabIndex={index == 0 ? 'first' : index == items.length - 1 ? 'last' : index}
                  key={item.id}
                  item={item}
                  isActive={item.id === activeItemId}
                  isDisabled={item.disabled}
                  activateTab={activateTab}
                  currentEditingTab={currentEditingTab}
                  setCurrentEditingTab={setCurrentEditingTab}
                  onTabRenamed={onTabRenamed}
                  dropdownOptions={dropdownOptions}
                  closeContextMenu={closeContextMenu}
                  callToClose={callToClose}
                  onDropdownAction={onDropdownAction}
                  allowEdit={allowEdit}
                  allowDnd={allowDnd}
                  popoverRef={popoverRef}
                  phantom={phantom}
                  size={size}
                  truncateText={truncateText}
                  showOptions={showOptions}
                  makeTabVisible={makeTabVisible}
                  onContextMenu={handleContextMenu}
                  className={className}
                  controlsOnDisabledTabs={controlsOnDisabledTabs}
                />
              );
            })}
            {currentContextMenuItem && (
              <FloatingContextMenu items={[
                ...(currentContextMenuItem.prependPopoverOptions
                  ? [...currentContextMenuItem.prependPopoverOptions, { separator: true, disabled: true }]
                  : []),
                ...contextMenuOptions,
                ...(currentContextMenuItem.appendPopoverOptions
                  ? [{ separator: true, disabled: true }, ...currentContextMenuItem.appendPopoverOptions]
                  : []),
              ]} onClick={(selectedItem: any) => {
                if (selectedItem?.item?.actionId === 'rename') {
                  activateTab(currentContextMenuItem.id);
                  setCurrentEditingTab(currentContextMenuItem.id);
                } else {
                  onDropdownAction(selectedItem, currentContextMenuItem.id);
                }
              }}
                menuProps={menuProps}
              />
            )}

            {/* <ContextMenu {...menuProps} closeOnClick textDisplayMode={'wrapped'} className={'p-0'}>
              <ReactFocusLock persistentFocus autoFocus returnFocus>
                <ContextMenuItem>
                  {currentContextMenuItem && (
                    <List
                      size={'compact' as any}
                      styleListContainer={{ textAlign: 'left' }}
                      hideFocusRing
                      items={[
                        ...(currentContextMenuItem.prependPopoverOptions
                          ? [...currentContextMenuItem.prependPopoverOptions, { separator: true, disabled: true }]
                          : []),
                        ...contextMenuOptions,
                        ...(currentContextMenuItem.appendPopoverOptions
                          ? [{ separator: true, disabled: true }, ...currentContextMenuItem.appendPopoverOptions]
                          : []),
                      ]}
                      onItemSelect={(selectedItem: any) => {
                        if (selectedItem?.item?.actionId === 'rename') {
                          activateTab(currentContextMenuItem.id);
                          setCurrentEditingTab(currentContextMenuItem.id);
                        } else {
                          onDropdownAction(selectedItem, currentContextMenuItem.id);
                        }
                      }}
                    />
                  )}
                </ContextMenuItem>
              </ReactFocusLock>
            </ContextMenu> */}


          </ul>
        </div>
      </SortableContext>
      {createPortal(
        <DragOverlay>{props.activeDndId ? renderSortableItemDragOverlay(props.activeDndId) : null}</DragOverlay>,
        document.body
      )}
    </DndContext>
  );

  function renderSortableItemDragOverlay(id: UniqueIdentifier) {
    const item = items.find((dndItem: any) => dndItem?.id === id);
    const index = items.indexOf(id);
    return (
      <TabMenuRenderer
        tabIndex={index === 0 ? 'first' : index == items.length - 1 ? 'last' : index}
        key={id}
        item={item}
        isActive={id === activeItemId}
        isDisabled={item.disabled}
        activateTab={activateTab}
        currentEditingTab={currentEditingTab}
        setCurrentEditingTab={setCurrentEditingTab}
        onTabRenamed={onTabRenamed}
        dropdownOptions={dropdownOptions}
        closeContextMenu={closeContextMenu}
        callToClose={callToClose}
        onDropdownAction={onDropdownAction}
        allowEdit={true}
        allowDnd={allowDnd}
        popoverRef={popoverRef}
        phantom={phantom}
        size={size}
        truncateText={truncateText}
        showOptions={showOptions}
        makeTabVisible={makeTabVisible}
        onContextMenu={handleContextMenu}
        className={className}
        controlsOnDisabledTabs={controlsOnDisabledTabs}
        isDragOverlay={true}
      />
    );
  }
};

const TabMenuRenderer = ({
  item,
  isActive,
  isDisabled,
  dropdownOptions,
  closeContextMenu,
  callToClose,
  onDropdownAction,
  activateTab,
  currentEditingTab,
  setCurrentEditingTab,
  onTabRenamed,
  allowEdit,
  allowDnd,
  popoverRef,
  phantom,
  size,
  truncateText,
  showOptions,
  tabIndex,
  makeTabVisible,
  onContextMenu,
  className,
  controlsOnDisabledTabs,
  isDragOverlay = false,
}) => {
  const [css] = useStyletron();
  const [tabName, setTabName] = useState(item.name);

  const { attributes, isDragging, listeners, setNodeRef, transform, transition } = useSortable({
    id: item.id,
    disabled: !allowDnd || currentEditingTab === item.id,
  });

  // TODO: Unify styles with styletron
  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    display: 'inline-flex',
  };

  const inputRef = useRef<HTMLInputElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const tabRef = useRef<HTMLDivElement>(null);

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
    if (tabName === '') {
      setTabName(item.name);
    } else {
      setCurrentEditingTab(undefined);
      item.editName(tabName);
    }
    setCurrentEditingTab(undefined);
  };

  const handleNameChange = (e: any) => {
    setTabName(e.target.value);
  };

  const handleInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === 'Tab') {
      handleInputBlur(e);
    }
  };

  const handleClick = (e: React.MouseEvent | React.KeyboardEvent) => {
    if (isActive && e.target && (e.target === labelRef.current || e.target === tabRef.current)) {
      if (allowEdit) {
        setCurrentEditingTab(item.id);
        makeTabVisible();
      }
    }
    e.preventDefault();
    e.stopPropagation();
    if (isActive && allowEdit) {
      setCurrentEditingTab(item.id);
      makeTabVisible();
    } else if (!isDisabled) {
      return activateTab(item.id, item.index);
    }
    return null;
  };

  return (
    <>
      <li
        key={item.id}
        data-key={item.id}
        className={css({
          color: isDisabled ? 'var(--epods--color-text-tab-disabled)' : 'var(--epods--color-grey-950)',
          listStyle: 'type: none',
          marginLeft: '0',
          textAlign: 'center',
          verticalAlign: 'bottom',
          fontSize: '100%',
          height: '100%',
          ':focus-visible': {
            outlineWidth: '0 !important',
            border: '2px solid var(--epods--color-bg-primary) !important',
          },
        })}
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        data-testid={`${testId}-list-item-${tabIndex}`}
        tabIndex={!controlsOnDisabledTabs && isDisabled ? -1 : 0}
        // TODO: Fix "aria-labelledby" and "aria-controls" accesibility issues
        // aria-controls={`tabpanel-${item.id}`}
        // aria-labelledby={`tab-${item.id}`}
        aria-roledescription={`sortable-tabpanel-${item.id}`}
        role="tab"
        aria-disabled={isDisabled}
        aria-selected={isActive ? 'true' : 'false'}
        onKeyPress={(e) => {
          if (e.key === 'Enter' && !item.disabled) {
            if (isActive) {
              setCurrentEditingTab(item.id);
            } else {
              activateTab(item.id, item.index);
            }
          }
        }}
        onContextMenu={onContextMenu}
      >
        <TabMenuButton
          tabIndex={tabIndex}
          closeContextMenu={closeContextMenu}
          popoverRef={popoverRef}
          id={item.id}
          name={tabName}
          isActive={isActive}
          isDisabled={isDisabled}
          isDragging={isDragging}
          isTabEditing={currentEditingTab === item.id}
          setTabEditing={() => setCurrentEditingTab(item.id)}
          dropdownOptions={
            showOptions && [
              ...(item.prependPopoverOptions
                ? [...item.prependPopoverOptions, { separator: true, disabled: true }]
                : []),
              ...dropdownOptions,
              ...(item.appendPopoverOptions ? [{ separator: true, disabled: true }, ...item.appendPopoverOptions] : []),
            ]
          }
          onDropdownAction={onDropdownAction}
          handleClick={handleClick}
          handleInput={handleInput}
          handleInputBlur={handleInputBlur}
          handleNameChange={handleNameChange}
          inputRef={inputRef}
          labelRef={labelRef}
          tabRef={tabRef}
          truncateText={truncateText}
          phantom={phantom}
          size={size}
          showOptions={showOptions}
          callToClose={callToClose}
          className={className}
          controlsOnDisabledTabs={controlsOnDisabledTabs}
          isDragOverlay={isDragOverlay}
        />
      </li>
    </>
  );
};

export const TabMenu = React.forwardRef((props: any, ref) => <_TabMenu listRef={ref} {...props} />);
