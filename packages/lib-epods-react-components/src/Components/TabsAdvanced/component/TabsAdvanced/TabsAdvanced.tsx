import React, { useEffect, useRef, useState } from 'react';
import { TButton } from '../../../Button';
import { focusRingInset } from '../../../../Themes/base/focusRing';
import { useResizeDetector } from 'react-resize-detector';
import { useStyletron } from '../../../../Themes';
import { TabMenu } from './TabMenu/TabMenu';
import { NewTab } from './NewTab/NewTab';
import * as meta from '../../../../meta-data.json';

const NAVIGATION_ACTIVE = 1;
const NAVIGATION_DISABLED = 0;
const NAVIGATION_HIDDEN = -1;
const SCROLL_INCREMENT = 100;

const TabsAdvanced = (props) => {
  const {
    items,
    activeItemId,
    activateTab,
    onTabRenamed,
    dropdownOptions,
    contextMenuOptions,
    onDropdownAction,
    allowEdit,
    allowDnd,
    phantom = false,
    size,
    contextMenuOnlyOnActive,
    truncateText,
    showOptions,
    createTab,
    allowCreate,
    customCreate,
    getShortcutCombination,
    changeDefaultSessionTemplate,
    swapSession,
    className,
    controlsOnDisabledTabs = false,
  } = props;

  const scrollContainerRef = useRef<HTMLInputElement>(null);
  const ulRef = useRef<HTMLInputElement>(null);
  const tabsNextPopoverRef = useRef<HTMLInputElement>(null);
  const intervalObj = useRef<any>(null);

  const [css] = useStyletron();

  const [state, setState] = useState<{
    leftNav: number;
    rightNav: number;
    scrollLeft: number;
    tabAlignRightMenuIndex: number | null;
    clientWidth: number;
    showOptions: boolean;
  }>({
    leftNav: NAVIGATION_HIDDEN,
    rightNav: NAVIGATION_HIDDEN,
    scrollLeft: 0,
    tabAlignRightMenuIndex: null,
    clientWidth: 0,
    showOptions: true,
  });

  // TODO: Research if neccesary
  const [activeDndId, setActiveDndId] = useState(null);

  const {
    width,
    height,
    ref: containerRef,
  } = useResizeDetector<HTMLDivElement>({
    refreshMode: 'debounce',
    refreshRate: 100,
    skipOnMount: false,
  });

  useEffect(() => {
    updateNavState();
  }, [width, swapSession, items]);

  useEffect(() => {
    scrollToTab(activeItemId);
  }, [activeItemId]);

  // Handles when a navButton is pressed
  const onNavButtonPressed = (direction) => {
    intervalObj.current = setInterval(() => {
      if (scrollContainerRef.current && ulRef.current) {
        if (direction === 'left') {
          scrollContainerRef.current.scrollLeft -= SCROLL_INCREMENT;
        } else {
          scrollContainerRef.current.scrollLeft += SCROLL_INCREMENT;
        }
        updateNavState();
      }
    }, 50);
  };

  // Handles when a navButton is released
  const onNavButtonReleased = () => {
    clearInterval(intervalObj.current);
  };

  /**
   * Adjusts the status of the navButtons depending on the current container scroll
   * @returns void
   */
  const updateNavState = () => {
    if (!scrollContainerRef?.current) {
      return;
    }
    const tabBar = scrollContainerRef.current;
    const isOverflowing = tabBar.scrollWidth > tabBar.clientWidth;

    if (isOverflowing) {
      const isLeftNavActive = tabBar.scrollLeft > 0;
      const isRightNavActive = tabBar.scrollLeft + tabBar.clientWidth < tabBar.scrollWidth - 1;
      setState({
        ...state,
        leftNav: isLeftNavActive ? NAVIGATION_ACTIVE : NAVIGATION_DISABLED,
        rightNav: isRightNavActive ? NAVIGATION_ACTIVE : NAVIGATION_DISABLED,
      });
    } else {
      setState({
        ...state,
        leftNav: NAVIGATION_HIDDEN,
        rightNav: NAVIGATION_HIDDEN,
      });
    }
  };

  /**
   * Given a tabId, scrolls the container, left or right depending on its current position
   * @param tabId The ID of the current active tab
   */
  const scrollToTab = (tabId) => {
    setTimeout(function () {
      const tabBar = scrollContainerRef.current;
      if (tabBar) {
        const tabElement = tabBar.querySelector(`[data-key="${tabId}"]`);

        if (tabElement) {
          const tabBarRect = tabBar.getBoundingClientRect();
          const tabRect = tabElement.getBoundingClientRect();

          if (tabRect.left < tabBarRect.left) {
            tabBar.scrollLeft -= tabBarRect.left - tabRect.left;
          } else if (tabRect.right > tabBarRect.right) {
            tabBar.scrollLeft += tabRect.right - tabBarRect.right;
          }
        }
      }
      updateNavState();
    }, 1);
  };

  const navButton = (direction) => {
    const type = `${direction}Nav`;
    const arrowType = direction === 'left' ? 'backward' : 'forward';
    const title = `Scroll tabs ${arrowType}`;
    if (state[type] < NAVIGATION_ACTIVE) {
      onNavButtonReleased();
    }
    const startHandler = () => onNavButtonPressed(direction);
    const stopHandler = onNavButtonReleased;
    if (state[type] !== NAVIGATION_HIDDEN) {
      return (
        <div
          className={css({
            flex: '0 0 auto',
            display: 'flex',
            alignItems: 'center',
            pointerEvents: 'all',
          })}
        >
          <TButton
            disabled={state[type] === NAVIGATION_DISABLED}
            theme="tertiary-phantom"
            iconBefore={`keyboard_arrow_${direction}`}
            overrides={{
              BaseButton: {
                style: {
                  ':focus': focusRingInset,
                },
              },
            }}
            size={size}
            tooltip={{
              content: title,
              placement: 'bottomLeft',
            }}
            aria-label={title}
            onKeyDown={(e) => {
              (e.key === 'Enter' || e.code === 'Space') && startHandler();
            }}
            onKeyUp={(e) => {
              (e.key === 'Enter' || e.code === 'Space') && stopHandler();
            }}
            onMouseDown={startHandler}
            onMouseUp={stopHandler}
            data-dir={direction}
          />
        </div>
      );
    }
    return null;
  };

  const componentHeight = () => {
    switch (size) {
      case 'mini':
        return 36;
      case 'compact':
        return 38;
      default:
        return 42;
    }
  };

  return (
    <div ref={containerRef} data-epo={`epo-tabs-session-${meta.version}`}>
      <span id="tabs-next-popover-mount-node" ref={tabsNextPopoverRef} />
      <div
        className={css({
          display: 'flex',
          height: `${componentHeight()}px`,
          pointerEvents: 'none',
          maxWidth: 'max-content',
          outline: activeDndId ? '1px dashed var(--epods--color-blue-a-700)' : 'none',
        })}
        data-epo={`epo-tabs-session-root-${meta.version}`}
      >
        <div
          className={css({
            display: 'flex',
            height: '100%',
            maxWidth: '100%',
            overflow: 'hidden',
            backgroundColor: 'var(--epods--color-bg)',
            gap: '8px',
          })}
          data-epo={`epo-tabs-session-tabs-${meta.version}`}
        >
          {/* Left navigation button */ navButton('left')}

          <div
            id="sessionsWrap"
            className={css({
              display: 'flex',
              height: '100%',
              overflowX: 'scroll',
              '::-webkit-scrollbar': {
                display: 'none',
              },
              scrollbarWidth: 'auto',
              scrollbarColor: 'auto',
            })}
            ref={scrollContainerRef}
          >
            <TabMenu
              onTabRenamed={onTabRenamed}
              makeTabVisible={() => {
                requestAnimationFrame(() => {
                  scrollToTab(activeItemId);
                });
              }}
              popoverRef={tabsNextPopoverRef.current}
              createTab={createTab}
              activateTab={activateTab}
              items={items}
              activeItemId={activeItemId}
              allowCreate={allowCreate}
              allowEdit={allowEdit}
              allowDnd={allowDnd}
              ref={ulRef}
              swapSession={swapSession}
              dropdownOptions={dropdownOptions}
              contextMenuOptions={contextMenuOptions}
              onDropdownAction={onDropdownAction}
              activeDndId={activeDndId}
              setActiveDndId={setActiveDndId}
              phantom={phantom}
              size={size}
              contextMenuOnlyOnActive={contextMenuOnlyOnActive}
              truncateText={truncateText}
              showOptions={showOptions}
              updateNavState={updateNavState}
              className={className}
              controlsOnDisabledTabs={controlsOnDisabledTabs}
            />
          </div>

          {/* Right navigation button */ navButton('right')}
        </div>

        {(allowCreate || customCreate) && (
          <div
            className={css({
              flex: '0 0 auto',
              paddingLeft: '8px',
              pointerEvents: 'all',
              backgroundColor: 'var(--epods--color-bg)',
            })}
            data-epo={`epo-tabs-session-new-tab-${meta.version}`}
          >
            {customCreate || (
              <NewTab
                createTab={createTab}
                getShortcutCombination={getShortcutCombination}
                allowCreate={allowCreate}
                changeDefaultSessionTemplate={changeDefaultSessionTemplate}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TabsAdvanced;
