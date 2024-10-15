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

interface ITabItemExtended extends ITabItem {
  index: number;
}

export const DndList = (props) => {
  const [css] = useStyletron();
  const {
    makeTabVisible,
    updateNavState,
  } = props;

  const [activeDndItem, setActiveDndItem] = useState<ITabItemExtended | undefined>(undefined);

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
    activateTab,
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
    const activeDndId = event.active.id
    const activeItem = items.find((item) => (item.id === activeDndId))
    const activeItemIndex = items.indexOf(activeDndId)
    setActiveDndItem({ ...activeItem, activeItemIndex });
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
    setActiveDndItem(undefined);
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

  const { menuProps, onContextMenu, closeContextMenu } = useContextMenu({ onHide });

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
                renderItem(item.id, index, false)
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
                      activateTab(currentContextMenuItem.id)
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
        <DragOverlay>{activeDndItem ? renderItem(activeDndItem.id, activeDndItem.index, true) : null}</DragOverlay>,
        document.body
      )}
    </DndContext>
  );

  function renderItem(id: UniqueIdentifier, index: number, isDragOverlay: boolean) {
    const item = items?.find((dndItem: any) => dndItem.id === id);
    return (
      <DndItem
        key={id}
        item={item}
        makeTabVisible={makeTabVisible}
        onContextMenu={handleContextMenu}
        isDragOverlay={isDragOverlay}
      />
    );
  }
};

const DndItem = ({
  item,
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
    items,
  } = tabsContext || {};

  const { id, isDisabled, index } = item;
  const isActive = activeItemId === id;
  const tabIndex = index === 0 ? 'first' : index == items.length - 1 ? 'last' : index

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
            makeTabVisible();
          } else {
            // activateTab(id, index);
            activateTab(id);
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
  );
};
