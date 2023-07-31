// @ts-nocheck
import PropTypes from 'prop-types';
import React, { Component } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { observer } from 'mobx-react';
// import { hotkeys } from 'services/shortcuts';

import TabMenuButton from '../TabMenuButton';

import './TabMenu.scss';

const NATIVE_MOUSE_EVENT = 0;
const CUSTOM_MOUSE_EVENT = 1;
const MOUSE_MOVE_INACTIVE = 0;
const MOUSE_MOVE_STARTED = 1;
const MOUSE_MOVE_IN_PROGRESS = 2;

const testId = 'session-tabs';

// const dropBoxCss = css`
//   display: inline-block;
// `;

// const dropPlaceholderCss = css`
//   top: 0;
//   width: 0;
//   height: 0;
// `;

// const menuCss = css`
//   position: relative;
//   display: inline-block;
//   list-style-type: none;
//   list-style-position: outside;
//   margin: 0;
//   padding: 0;
//   white-space: nowrap;
//   pointer-events: all;
// `;

// const menuItemCss = (isActive) => {
//   return css`
//     color: var(--epods--color-grey-950);
//     display: -ms-inline-flexbox;
//     display: inline-flex;
//     list-style-type: none;
//     margin-left: 0;
//     text-align: center;
//     vertical-align: bottom;
//     font-size: 100%;
//     height: 36px;

//     &:first-child {
//       > div {
//         border-left: 0;
//       }
//     }

//     &:hover {
//       color: var(--epods--color-bluegrey-700);
//     }

//     ${isActive &&
//     css`
//       &:hover {
//         color: var(--epods--color-bluegrey-700);
//       }
//     `}
//   `;
// };

@observer
class TabMenu extends Component {
  onCreateSession = () => {
    this.props.createTab();
  };

  onActivateNextSession = () => {
    this.onActivateSession();
  };

  onActivatePrevSession = () => {
    this.onActivateSession(false);
  };

  onActivateSession = (isForwardWay = true) => {
    const { items, activeItemId, activateTab } = this.props;

    let activeIndex = -1;
    items.find((item, index) => {
      activeIndex = index;
      return item.id === activeItemId;
    });

    if (activeIndex !== -1) {
      let nextActiveIndex = activeIndex - 1 < 0 ? items.length - 1 : activeIndex - 1;
      if (isForwardWay) {
        nextActiveIndex = activeIndex + 1 >= items.length ? 0 : activeIndex + 1;
      }
      activateTab(items[nextActiveIndex].id, items[nextActiveIndex].index);
    }
  };

  renderShortcuts = () => {
    return hotkeys([
      // {
      //   name: 'CREATE_SESSION',
      //   callback: this.onCreateSession,
      // },
      // {
      //   name: 'DISPLAY_NEXT_SESSION',
      //   callback: this.onActivateNextSession,
      // },
      // {
      //   name: 'DISPLAY_PREVIOUS_SESSION',
      //   callback: this.onActivatePrevSession,
      // },
    ]);
  };

  onDragEnd = (result) => {
    const { isReordering, setReordering, swapSession } = this.props;
    if (isReordering) {
      setReordering(false);
    }
    const itemId = parseInt(result.draggableId, 10);
    if (!result.destination || result.destination.index === result.source.index) {
      this.makeTabVisible(result.source.index + 1, itemId);
      return;
    }
    swapSession(result.source.index, result.destination.index);
    this.makeTabVisible(result.destination.index + 1, itemId);
  };

  makeTabVisible = (tabIndex, itemId) => {
    const { items, activeItemId, activateTab, makeTabVisible } = this.props;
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

  eventType = NATIVE_MOUSE_EVENT;
  moveAction = MOUSE_MOVE_INACTIVE;
  mouseClientY = 0;

  /**
   * Handles mousemove event in order to keep only horizontal movements
   * @param {MouseEvent} e
   */
  onMouseMove = (e) => {
    if (!this.moveAction) return;
    if (this.moveAction === MOUSE_MOVE_STARTED) {
      this.mouseClientY = e.clientY;
      this.moveAction = MOUSE_MOVE_IN_PROGRESS;
    }
    if (!this.eventType) {
      const mouseEvent = new MouseEvent('mousemove', {
        clientY: this.mouseClientY,
        clientX: e.clientX,
      });
      this.eventType = CUSTOM_MOUSE_EVENT;
      document.dispatchEvent(mouseEvent);
    } else {
      this.eventType = NATIVE_MOUSE_EVENT;
    }
  };

  render() {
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
      onRunATopUp,
      onEditATopUpSearchDate,
      aTopUpSearchDate,
      dropdownOptions,
      onDropdownAction,
    } = this.props;

    return (
      <DragDropContext
        onDragEnd={(result) => {
          this.onDragEnd(result);
          document.removeEventListener('mousemove', this.onMouseMove);
          this.moveAction = MOUSE_MOVE_INACTIVE;
        }}
        onBeforeCapture={(draggable) => {
          setReordering(true, () => {
            this.moveAction = MOUSE_MOVE_STARTED;
            document.addEventListener('mousemove', this.onMouseMove);
          });
        }}
      >
        <Droppable droppableId="session-dropbox-id" direction="horizontal">
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              // css={dropBoxCss}
              style={{
                display: "inline-block"
              }}
              data-testid={`${testId}-dropbox`}
            >
              <ul
                // css={menuCss}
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
                // style={
                //   snapshot.isDraggingOver ? { backgroundColor: 'var(--epods--color-blue-100)' } : {}
                // }
              >
                {items?.map((item, index) => {
                  const isActive = item.id === activeItemId;
                  const alignDropdownToRight =
                    tabAlignRightMenuIndex !== null ? index + 1 >= tabAlignRightMenuIndex : false;
                  return (
                    <Draggable key={item.id} draggableId={`${item.id}`} index={index}>
                      {(provided, snapshot) => (
                        <li
                          key={item.id}
                          // css={menuItemCss(isActive)}
                          className="menuItemCss"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={
                            snapshot.isDragging
                              ? {
                                  ...provided.draggableProps.style,
                                  border: '1px solid var(--epods--color-blue-700)',
                                }
                              : provided.draggableProps.style
                          }
                          data-testid={`${testId}-list-item`}
                          onKeyPress={e => {
                            if (e.key === "Enter") {
                              activateTab(item.id, item.index)
                            }
                          }}
                        >
                          <TabMenuButton
                            id={item.id}
                            name={item.name}
                            template={item.template}
                            onRunATopUp={item.isATopUp ? onRunATopUp : null}
                            onEditATopUpSearchDate={item.isATopUp ? onEditATopUpSearchDate : null}
                            aTopUpSearchDate={item.isATopUp ? aTopUpSearchDate : null}
                            isActive={isActive}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              return !isActive ? activateTab(item.id, item.index) : null;
                            }}
                            editName={(name, tabElement) => {
                              item.editName(name).finally(() => onTabRenamed(tabElement));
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
                          />
                        </li>
                      )}
                    </Draggable>
                  );
                })}
                {this.renderShortcuts()}
              </ul>
              <div
                style={{
                  top: "0",
                  width: "0",
                  height: "0"
                }}
              >{provided.placeholder}</div>
            </div>
          )}
        </Droppable>
      </DragDropContext>
    );
  }
}

TabMenu.propTypes = {
  items: PropTypes.object.isRequired,
  activateTab: PropTypes.func.isRequired,
  activeItemId: PropTypes.number.isRequired,
  createTab: PropTypes.func,
  removeActiveSession: PropTypes.func.isRequired,
  cloneActiveSession: PropTypes.func.isRequired,
  isScrollable: PropTypes.bool.isRequired,
  sessionsCount: PropTypes.number,
  navigateToDejavuFamily: PropTypes.func.isRequired,
  tabRightMenuIndex: PropTypes.number,
  listRef: PropTypes.any.isRequired,
  activeSessionId: PropTypes.number.isRequired,
  onTabRenamed: PropTypes.func.isRequired,
  makeTabVisible: PropTypes.func.isRequired,
  swapSession: PropTypes.func.isRequired,
  onRunATopUp: PropTypes.func,
  onEditATopUpSearchDate: PropTypes.func,
  aTopUpSearchDate: PropTypes.string,
  isReordering: PropTypes.bool.isRequired,
  setReordering: PropTypes.func.isRequired,
};

export default React.forwardRef((props, ref) => <TabMenu listRef={ref} {...props} />);
