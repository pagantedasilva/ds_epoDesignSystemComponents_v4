import React, { useContext, useRef, useState } from 'react';
import { TabsContext } from '../..';
import { createPortal } from 'react-dom';
import { useStyletron } from 'styletron-react';
import TabItem from '../TabMenuButton/TabMenuButton';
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
import { useContextMenu } from '../../../../Contextmenu-next';
import { FloatingContextMenu } from '../../../../Floating-ui/Components/FloatingDropdownMenu';
import { ITabItem } from '../../../types'
import { TEST_ID } from '../../../constants';
import { uListStyles, listItemStyles } from '../../../styles';

export const DndList = (props) => {
  const [css] = useStyletron();
  const {
    makeTabVisible,
    updateNavState,
  } = props;

  const [activeDndId, setActiveDndId] = useState<string | null>(null);

  const tabsContext = useContext(TabsContext);

  const {
    items,
    activeItemId,
    dropdownOptions,
    contextMenuOptions,
    onDropdownAction,
    swapSession,
    phantom,
    currentEditingTab,
    setCurrentEditingTab,
    contextMenuOnlyOnActive,
  } = tabsContext || {};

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
    setActiveDndId(event.active.id);
  }

  const handleDragOver = (event) => {
    const activeId = event.active.id;
    const overId = event.over?.id;

    if (overId && activeId !== overId) {

      const oldIndex = items?.findIndex((item) => item.id === activeId);
      const newIndex = items?.findIndex((item) => item.id === overId);

      swapSession(oldIndex, newIndex);
    }
  };

  const handleDragEnd = () => {
    setActiveDndId(null);
    updateNavState();
  };

  const screenReaderInstructions: ScreenReaderInstructions = {
    draggable: `
		  To pick up a sortable item, press the space bar.
		  While sorting, use the arrow keys to move the item.
		  Press space again to drop the item in its new position, or press escape to cancel.
		`,
  };

  const [currentContextMenuItem, setCurrentContextMenuItem] = useState<ITabItem | undefined>(undefined);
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
        const selectedItemId = items?.find((item) => String(item.id) === String(itemId));
        setCurrentContextMenuItem(selectedItemId);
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
          data-testid={`${TEST_ID}-dropbox`}
        >
          <ul
            className={css(uListStyles(currentEditingTab, phantom))}
            role="tablist"
            data-name="sessions"
            data-testid={`${TEST_ID}-list`}
          // TODO: Fix "aria-labelledby" accesibility issues
          // aria-labelledby="tablist-1"
          >
            {items?.map((item, index) => {
              return (
                <DndItem
                  tabIndex={index == 0 ? 'first' : index == items.length - 1 ? 'last' : index}
                  key={item.id}
                  item={item}
                  // closeContextMenu={closeContextMenu}
                  // callToClose={callToClose}
                  makeTabVisible={makeTabVisible}
                  onContextMenu={handleContextMenu}
                />
              );
            })}
            {currentContextMenuItem && (
              <FloatingContextMenu
                items={[
                  ...(currentContextMenuItem.prependPopoverOptions
                    ? [...currentContextMenuItem.prependPopoverOptions, { separator: true, disabled: true }]
                    : []),
                  ...contextMenuOptions,
                  ...(currentContextMenuItem.appendPopoverOptions
                    ? [{ separator: true, disabled: true }, ...currentContextMenuItem.appendPopoverOptions]
                    : []),
                ]}
                onClick={(selectedItem: any) => {
                  if (selectedItem.item.actionId === 'rename') {
                    setTimeout(() => {
                      setCurrentEditingTab(currentContextMenuItem.id);
                    }, 200);
                  } else if (onDropdownAction) {
                    onDropdownAction(selectedItem, currentContextMenuItem.id);
                  }
                }}
                menuProps={menuProps}
                closeContextMenu={closeContextMenu}
              />
            )}
          </ul>
        </div>
      </SortableContext>
      {createPortal(
        <DragOverlay>{activeDndId ? renderSortableItemDragOverlay(activeDndId) : null}</DragOverlay>,
        document.body
      )}
    </DndContext>
  );

  function renderSortableItemDragOverlay(id: UniqueIdentifier) {
    const item = items?.find((dndItem: any) => dndItem.id === id);
    const index = items?.indexOf(id);
    return (
      <DndItem
        key={id}
        item={item}
        tabIndex={index === 0 ? 'first' : index == items.length - 1 ? 'last' : index}
        // closeContextMenu={closeContextMenu}
        // callToClose={callToClose}
        makeTabVisible={makeTabVisible}
        onContextMenu={handleContextMenu}
        isDragOverlay={true}
      />
    );
  }
};

const DndItem = ({
  item,
  tabIndex,
  makeTabVisible,
  onContextMenu,
  isDragOverlay = false,
}) => {

  const tabsContext = useContext(TabsContext);

  const {
    activateTab,
    allowDnd,
    controlsOnDisabledTabs,
    currentEditingTab,
    setCurrentEditingTab,
    activeItemId,
  } = tabsContext || {};

  const { id, isDisabled } = item;
  const isActive = activeItemId === id;

  const [css] = useStyletron();

  const { attributes, isDragging, listeners, setNodeRef, transform, transition } = useSortable({
    id: id,
    disabled: !allowDnd || currentEditingTab === id,
  });

  // TODO: Unify styles with styletron
  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    display: 'inline-flex',
  };

  return (
    <>
      <li
        key={id}
        data-key={id}
        className={css(listItemStyles(isDisabled))}
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        data-testid={`${TEST_ID}-list-item-${tabIndex}`}
        tabIndex={!controlsOnDisabledTabs && isDisabled ? -1 : 0}
        // TODO: Fix "aria-labelledby" and "aria-controls" accesibility issues
        // aria-controls={`tabpanel-${id}`}
        // aria-labelledby={`tab-${id}`}
        aria-roledescription={`sortable-tabpanel-${id}`}
        role="tab"
        aria-disabled={isDisabled}
        aria-selected={isActive ? 'true' : 'false'}
        onKeyPress={(e) => {
          if (e.key === 'Enter' && !item.disabled) {
            if (isActive) {
              setCurrentEditingTab(id);
            } else {
              activateTab(id, item.index);
            }
          }
        }}
        onContextMenu={onContextMenu}
      >
        <TabItem
          item={item}
          isDragging={isDragging}
          isDragOverlay={isDragOverlay}
          makeTabVisible={makeTabVisible}
        />
      </li>
    </>
  );
};
