import React, { Component, useState } from 'react';
import { useStyletron } from 'styletron-react';
import { TabMenuButton } from '../TabMenuButton/TabMenuButton';
import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { coordinateGetter } from './KeyboardCoordinates';
import { ContextMenu, ContextMenuItem, useContextMenu } from '../../../../Contextmenu-next';
import { List } from '../../../../List';

const testId = 'session-tabs';

const _TabMenu = (props) => {

  const activationConstraint = {
    delay: 150,
    tolerance: 5,
  }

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
  }

  const keyboardSensor = useSensor(KeyboardSensor, {
    keyboardCodes,
    coordinateGetter,
  });

  const sensors = useSensors(mouseSensor, touchSensor, keyboardSensor);

  const onDragEnd = (result) => {
    const { items, isReordering, setReordering, swapSession } = props;
    if (isReordering) {
      setReordering(false);
    }
    const oldIndex = items.findIndex(item => item.id === result.active.id);
    const newIndex = items.findIndex(item => item.id === result.over.id);
    if (!result.over || newIndex === oldIndex) {
      makeTabVisible(oldIndex + 1, result.active.id);
      return;
    }
    swapSession(oldIndex, newIndex);
    makeTabVisible(newIndex + 1, result.active.id);
  };

  const makeTabVisible = (tabIndex, itemId) => {
    const { items, activeItemId, activateTab, makeTabVisible } = props;
    const item = items.find((item) => item.id === itemId);
    const isActive = item.id === activeItemId;
    const timeout = setTimeout(() => {
      makeTabVisible(tabIndex);
      if (!isActive) {
        activateTab(item.id, item.index);
      }
      clearTimeout(timeout);
    }, 0);
  };

  const {
    items,
    activeItemId,
    activateTab,
    removeActiveSession,
    cloneActiveSession,
    sessionsCount,
    tabAlignRightMenuIndex,
    navigateToDejavuFamily,
    listRef,
    activeSessionId,
    onTabRenamed,
    isReordering,
    setReordering,
    dropdownOptions,
    contextMenuOptions,
    onDropdownAction,
    allowEdit,
    allowDnd,
    popoverRef,
  } = props;

  return (
    <DndContext
      onDragEnd={onDragEnd}
      sensors={sensors}
    >
      <SortableContext items={items.map(item => item.id)}>
        <div
          style={{
            display: "inline-block"
          }}
          data-testid={`${testId}-dropbox`}
        >
          <ul
            style={{
              position: "relative",
              display: "inline-block",
              listStyleType: "none",
              listStylePosition: "outside",
              margin: "0",
              padding: "0",
              whiteSpace: "nowrap",
              pointerEvents: "all"
            }}
            ref={listRef}
            data-name="sessions"
            data-testid={`${testId}-list`}
          >
            {items?.map((item, index) => {
              const isActive = item.id === activeItemId;
              const alignDropdownToRight =
                tabAlignRightMenuIndex !== null ? index + 1 >= tabAlignRightMenuIndex : false;
              return (
                <TabMenuRenderer
                  item={item}
                  isActive={isActive}
                  isDisabled={item.disabled}
                  activateTab={activateTab}
                  onTabRenamed={onTabRenamed}
                  alignDropdownToRight={alignDropdownToRight}
                  sessionsCount={sessionsCount}
                  removeActiveSession={removeActiveSession}
                  cloneActiveSession={cloneActiveSession}
                  navigateToDejavuFamily={navigateToDejavuFamily}
                  activeSessionId={activeSessionId}
                  isReordering={isReordering}
                  dropdownOptions={dropdownOptions}
                  contextMenuOptions={contextMenuOptions}
                  onDropdownAction={onDropdownAction}
                  allowEdit={allowEdit}
                  allowDnd={allowDnd}
                  popoverRef={popoverRef}
                />
              );
            })}
          </ul>
        </div>
      </SortableContext>
    </DndContext>
  );
}

const TabMenuRenderer = ({
  item,
  isActive,
  isDisabled,
  alignDropdownToRight,
  sessionsCount,
  removeActiveSession,
  cloneActiveSession,
  navigateToDejavuFamily,
  activeSessionId,
  isReordering,
  dropdownOptions,
  contextMenuOptions,
  onDropdownAction,
  activateTab,
  onTabRenamed,
  allowEdit,
  allowDnd,
  popoverRef }) => {
  const [css] = useStyletron();
  const [tabEditing, setTabEditing] = useState(false);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: item.id, disabled: !allowDnd });

  const { menuProps, onContextMenu } = useContextMenu({ onShow, onHide });

  function onShow() { }
  function onHide() { }

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <>
      <li
        onContextMenu={(isDisabled || !(contextMenuOptions?.length ?? dropdownOptions?.length)) ? undefined : onContextMenu}
        key={item.id}
        className={css({
          color: isDisabled ? "var(--epods--color-text-tab-disabled)" : "var(--epods--color-grey-950)",
          display: "inline-flex",
          listStyle: "type: none",
          marginLeft: "0",
          textAlign: "center",
          verticalAlign: "bottom",
          fontSize: "100%",
          height: "36px",
          ":focus": {
            outline: "1px solid var(--epods--color-bg-primary) !important"
          }
        })}
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        data-testid={`${testId}-list-item`}
        tabIndex={isDisabled ? -1 : 0}
        onKeyPress={e => {
          if (e.key === "Enter" && !item.disabled) {
            if (isActive) {
              setTabEditing(true);
            } else {
              activateTab(item.id, item.index)
            }
          }
        }}
      >
        <TabMenuButton
          popoverRef={popoverRef}
          id={item.id}
          name={item.name}
          template={item.template}
          isActive={isActive}
          isDisabled={isDisabled}
          isTabEditing={tabEditing}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            return !isActive && !isDisabled ? activateTab(item.id, item.index) : null;
          }}
          editName={(name, tabElement) => {
            setTabEditing(false);
            item.editName(name)?.finally(() => onTabRenamed(tabElement));
          }}
          alignRight={alignDropdownToRight}
          sessionsCount={sessionsCount}
          removeActiveSession={removeActiveSession}
          cloneActiveSession={cloneActiveSession}
          navigateToDejavuFamily={navigateToDejavuFamily}
          activeSessionId={activeSessionId}
          isReordering={isReordering}
          dropdownOptions={dropdownOptions}
          onDropdownAction={onDropdownAction}
          allowEdit={allowEdit}
        />
      </li>
      <ContextMenu {...menuProps} closeOnClick>
        <ContextMenuItem>
          <List
            size={'compact' as any}
            styleListContainer={{ textAlign: "left" }}
            hideFocusRing
            items={contextMenuOptions ?? dropdownOptions}
            onItemSelect={(item: any) => { onDropdownAction(item, item.id) }}
          />
        </ContextMenuItem>
      </ContextMenu>
    </>
  );
}

export const TabMenu = React.forwardRef((props: any, ref) => <_TabMenu listRef={ref} {...props} />);
