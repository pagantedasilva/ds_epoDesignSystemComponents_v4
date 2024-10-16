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
import { ITabItem, DndListProps, DndItemProps } from '../../../types'
import { TEST_ID, DND_ACTIVATION_DISTANCE, SCREEN_READER_INSTRUCTIONS, FIRST_TAB_INDEX, LAST_TAB_INDEX, RENAME_ACTION } from '../../../constants';
import { uListStyles, listItemStyles } from '../../../styles';
import { findIndexes, findItemAndIndexById, getProcessedOptions } from '../../../utils';


export const DndList = (props: DndListProps) => {
  const [css] = useStyletron();
  const {
    makeTabVisible,
    updateNavState,
  } = props;

  const [activeDndItem, setActiveDndItem] = useState<ITabItem | undefined>(undefined);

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
    showOptions,
  } = tabsContext || {};

  const activationConstraint = {
    distance: DND_ACTIVATION_DISTANCE,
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
    const { item: activeItem, index } = findItemAndIndexById(items, activeDndId);
    setActiveDndItem(activeItem);
  }

  const handleDragOver = (event) => {
    const activeId = event.active.id;
    const overId = event.over.id;

    if (overId && activeId !== overId) {
      const { oldIndex, newIndex } = findIndexes(items, activeId, overId);
      swapSession(oldIndex, newIndex);
    }
  };

  const handleDragEnd = () => {
    setActiveDndItem(undefined);
    updateNavState();
  };

  const screenReaderInstructions: ScreenReaderInstructions = {
    draggable: SCREEN_READER_INSTRUCTIONS,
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
                renderItem(item.id, false)
              );
            })}
            {currentContextMenuItem && (
              <FloatingContextMenu
                items={getProcessedOptions(currentContextMenuItem, showOptions, contextMenuOptions)}
                onClick={(selectedItem: any) => {
                  if (selectedItem.item.actionId === RENAME_ACTION) {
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
        <DragOverlay>{activeDndItem ? renderItem(activeDndItem.id, true) : null}</DragOverlay>,
        document.body
      )}
    </DndContext>
  );

  function renderItem(id: UniqueIdentifier, isDragOverlay: boolean) {
    const { item, index } = findItemAndIndexById(items, id);
    return (
      <DndItem
        key={id}
        index={index}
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
  index,
  makeTabVisible,
  onContextMenu,
  isDragOverlay,
}: DndItemProps) => {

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

  const { id, disabled: isItemDisabled, } = item;
  const isActive = activeItemId === id;
  const tabIndex = index === 0 ? FIRST_TAB_INDEX : index == items.length - 1 ? LAST_TAB_INDEX : index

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
      className={css(listItemStyles(isItemDisabled))}
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      data-testid={`${TEST_ID}-list-item-${tabIndex}`}
      tabIndex={!controlsOnDisabledTabs && isItemDisabled ? -1 : 0}
      // TODO: Fix "aria-labelledby" and "aria-controls" accesibility issues
      // aria-controls={`tabpanel-${id}`}
      // aria-labelledby={`tab-${id}`}
      aria-roledescription={`sortable-tabpanel-${id}`}
      role="tab"
      aria-disabled={isItemDisabled}
      aria-selected={isActive ? 'true' : 'false'}
      onKeyPress={(e) => {
        if (e.key === 'Enter' && !isItemDisabled) {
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
        index={index}
        isDragging={isDragging}
        isDragOverlay={isDragOverlay}
        makeTabVisible={makeTabVisible}
      />
    </li>
  );
};
