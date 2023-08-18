import React, { Component, useEffect, useRef } from 'react';
import { observer } from 'mobx-react';
import { Icon } from '../../../../Components';
import TabMenu from './TabMenu/TabMenu';
import NewTab from './NewTab/NewTab';
import { useResizeDetector } from 'react-resize-detector';
import { useStyletron } from '../../../../Themes';

const NAVIGATION_ACTIVE = 1;
const NAVIGATION_INACTIVE = 0;
const NAVIGATION_HIDDEN = -1;
const MAX_SESSION_WRAP_WIDTH = 800;

export function passiveEventHandlerSupport() {
  let supported = false;
  try {
    const opts = Object.defineProperty({}, 'passive', {
      get: function () {
        supported = true;
      },
    });
    window.addEventListener('test', null, opts);
  } catch (e) { }

  return supported;
}

@observer
class SessionTabs extends Component<any, any> {

  maxSessionWrapWidth = 800;
  scrollIncrement = 100;
  scrollContainerRef: React.RefObject<any>;
  rootRef: React.RefObject<any>;
  wrapRef: React.RefObject<any>;
  ulRef: React.RefObject<any>;
  newRef: React.RefObject<any>;
  navRef: React.RefObject<any>;
  isSupportsPassiveEventHandler: boolean;
  intervalObj: any;

  /**
   * Creates an instance of SessionTabs.
   *
   * @param {any} props
   * @memberOf SessionTabs
   */
  constructor(props) {
    super(props);
    this.scrollIncrement = 100;
    this.scrollContainerRef = React.createRef();
    this.rootRef = React.createRef();
    this.wrapRef = React.createRef();
    this.ulRef = React.createRef();
    this.newRef = React.createRef();
    this.navRef = React.createRef();
    this.state = {
      leftNav: NAVIGATION_HIDDEN,
      rightNav: NAVIGATION_HIDDEN,
      scrollLeft: 0,
      tabAlignRightMenuIndex: null,
      clientWidth: 0,
      isReordering: false,
    };
    this.isSupportsPassiveEventHandler = passiveEventHandlerSupport();
  }

  /**
   * Fired when SessionTabs is added to DOM.
   *
   * @memberOf SessionTabs
   */
  componentDidMount() {
    const opts = this.isSupportsPassiveEventHandler ? { passive: true, capture: false } : false;
    // window.addEventListener('resize', this.windowResizeHandler, opts);
    const timeout = setTimeout(() => {
      this.makeActiveTabVisible();
      clearTimeout(timeout);
    }, 1500);
  }

  windowResizeHandler = () => {
    typeof this.remeasure === 'function' && this.remeasure(false);
  };

  /**
   * Fired when SessionTabs is about to be removed from DOM.
   *
   * @memberOf SessionTabs
   */
  componentWillUnmount() {
    // Double check to clear the interval counter
    this.onNavigationStop();
    const opts = this.isSupportsPassiveEventHandler ? { passive: true, capture: false } : false;
    // window.removeEventListener('resize', this.windowResizeHandler, opts);
  }

  /**
   * Fired when SessionTabs is rerendered because of fresh props.
   *
   * @memberOf SessionTabs
   */
  UNSAFE_componentWillUpdate(nextProps) {
    if (this.props.items.length !== nextProps.items.length) {
      // Use setTimeout with 0 timeout, so remeasuring can take place out of original flow
      const timeout = setTimeout(() => {
        this.remeasure(nextProps.items.length > this.props.items.length);
        clearTimeout(timeout);
      }, 50);
    }
  }

  /**
   * Remeasures session bar, to decide if next/prev buttons should be hidden/displayed.
   *
   * @memberOf SessionTabs
   */
  remeasure = (newSession = false) => {
    if (
      !this.rootRef?.current ||
      !this.wrapRef?.current ||
      !this.ulRef?.current ||
      !this.scrollContainerRef?.current
    ) {
      this.setState({
        scrollLeft: 0,
        leftNav: NAVIGATION_HIDDEN,
        rightNav: NAVIGATION_HIDDEN,
        clientWidth: this.scrollContainerRef?.current?.clientWidth ?? 0,
      });
      return;
    }

    this.rootRef.current.querySelector('#sessionsWrap').style.minWidth = '0px';

    const ulRef = this.ulRef.current;
    const scrollContainerRef = this.scrollContainerRef.current;

    // Show/hide/disable/enable left and right nav buttons for sessions
    let leftNav, rightNav;
    let scrollLeft = 0;
    const scrollContainerWidth = scrollContainerRef.clientWidth;
    const ulWidth = ulRef.clientWidth;
    if (scrollContainerRef.getBoundingClientRect().width >= ulRef.getBoundingClientRect().width) {
      leftNav = NAVIGATION_HIDDEN;
      rightNav = NAVIGATION_HIDDEN;
    } else if (newSession) {
      scrollLeft = ulWidth - scrollContainerWidth;
      if (scrollLeft < 0) scrollLeft = 0;
      rightNav = NAVIGATION_INACTIVE;
      leftNav = NAVIGATION_ACTIVE;
      scrollContainerRef.scrollLeft = scrollLeft;
    } else {
      if (scrollContainerWidth === this.state.clientWidth) {
        scrollLeft = this.state.scrollLeft;
      } else {
        scrollLeft =
          this.state.scrollLeft === 0
            ? 0
            : this.state.scrollLeft + this.state.clientWidth - scrollContainerWidth;
      }
      if (scrollLeft < 0) scrollLeft = 0;
      scrollLeft = Math.ceil(scrollLeft);

      leftNav = scrollLeft > 0 ? NAVIGATION_ACTIVE : NAVIGATION_INACTIVE;
      rightNav =
        scrollContainerWidth + scrollLeft >= ulWidth ? NAVIGATION_INACTIVE : NAVIGATION_ACTIVE;

      scrollContainerRef.scrollLeft = scrollLeft;
    }
    const clientWidth = this.clamp(ulWidth, 0, scrollContainerWidth);
    if (leftNav === NAVIGATION_HIDDEN) {
      this.rootRef.current.querySelector('#sessionsWrap').style.minWidth = `${clientWidth}px`;
    }
    this.setState({
      leftNav: leftNav,
      rightNav: rightNav,
      scrollLeft: scrollLeft,
      clientWidth: clientWidth,
    });
    this.changeTabAlignRightMenuIndex();
  };

  /**
   * Corrects container scroll after session rename
   * @param {HTMLElement} tabElement
   */
  onTabRenamed = (tabElement) => {
    const scrollContainerRef = this.scrollContainerRef.current;
    if (scrollContainerRef) {
      const offset =
        tabElement.offsetWidth +
        tabElement.offsetLeft -
        scrollContainerRef.clientWidth -
        scrollContainerRef.scrollLeft +
        1;
      if (offset > 0) {
        scrollContainerRef.scrollLeft += offset;
        this.setState({
          scrollLeft: scrollContainerRef.scrollLeft,
        });
      }
      this.remeasure(false);
    }
  };

  /**
   * Makes an active tab visible on mount phase
   */
  makeActiveTabVisible = () => {
    const { items, activeItemId } = this.props;
    const tabIndex = items.findIndex((item) => item.id === activeItemId);
    if (tabIndex !== -1) {
      this.makeTabVisible(tabIndex + 1);
    } else {
      this.remeasure(false);
    }
  };

  /**
   * Ensures that a tab is visible
   * @param {number} tabIndex - tab index, starts from 1
   */
  makeTabVisible = (tabIndex) => {
    const ulRef = this.ulRef.current;
    const scrollContainerRef = this.scrollContainerRef.current;
    if (ulRef && scrollContainerRef) {
      const tabElement = ulRef.querySelector(`li:nth-of-type(${tabIndex})`);
      if (tabElement) {
        const containerLeft = scrollContainerRef.scrollLeft;
        const containerRight = containerLeft + scrollContainerRef.clientWidth + 1;
        const tabLeft = tabElement.offsetLeft;
        const tabRight = tabLeft + tabElement.clientWidth;
        // scroll container to make tab visible or just remeasure
        if (tabLeft > containerRight || tabRight > containerRight) {
          const offset = tabRight - scrollContainerRef.clientWidth + tabElement.clientWidth;
          const rightNav =
            scrollContainerRef.clientWidth + offset >= ulRef.clientWidth
              ? NAVIGATION_INACTIVE
              : NAVIGATION_ACTIVE;
          scrollContainerRef.scrollLeft = offset;
          this.setState({
            scrollLeft: scrollContainerRef.scrollLeft,
            rightNav,
            leftNav: NAVIGATION_ACTIVE,
          });
        } else {
          this.remeasure(false);
        }
      }
    }
  };

  /**
   * Handler for starting navigation of hidden sessions in session bar.
   *
   * @param {object} e
   * @memberOf SessionTabs
   */
  onNavigationStart = (e) => {
    const button = e.currentTarget;
    const direction = button.getAttribute('data-dir');
    const ulRef = this.ulRef.current;
    const scrollContainerRef = this.scrollContainerRef.current;
    if (ulRef && scrollContainerRef) {
      this.intervalObj = setInterval(() => {
        let scrollLeft =
          this.state.scrollLeft +
          (direction === 'right' ? this.scrollIncrement : -this.scrollIncrement);
        if (scrollLeft + scrollContainerRef.clientWidth > ulRef.clientWidth) {
          scrollLeft = ulRef.clientWidth - scrollContainerRef.clientWidth;
        }
        if (scrollLeft < 0) scrollLeft = 0;
        scrollContainerRef.scrollLeft = scrollLeft;
        this.setState({
          leftNav: scrollLeft > 0 ? NAVIGATION_ACTIVE : NAVIGATION_INACTIVE,
          rightNav:
            scrollContainerRef.clientWidth + scrollLeft >= ulRef.clientWidth
              ? NAVIGATION_INACTIVE
              : NAVIGATION_ACTIVE,
          scrollLeft: scrollLeft,
          clientWidth: this.scrollContainerRef?.current?.clientWidth ?? 0,
        });
        setTimeout(this.changeTabAlignRightMenuIndex, 0);
      }, 50);
    }
  };

  clamp(number, boundOne, boundTwo) {
    if (!boundTwo) {
      return Math.max(number, boundOne) === boundOne ? number : boundOne;
    } else if (Math.min(number, boundOne) === number) {
      return boundOne;
    } else if (Math.max(number, boundTwo) === number) {
      return boundTwo;
    }
    return number;
  };

  /**
   * Handler for stopping navigation of hidden sessions in session bar.
   *
   * @param {any} e
   * @memberOf SessionTabs
   */
  onNavigationStop = () => {
    clearInterval(this.intervalObj);
  };

  /**
   * Calculate the ordinal index of the tab, starting from which the tab dropdown menu should be aligned on the right side
   */
  changeTabAlignRightMenuIndex = () => {
    const wrapRef = this.wrapRef.current;
    const ulRef = this.ulRef.current;
    const newRef = this.newRef.current;
    const navRef = this.navRef.current;
    if (ulRef && wrapRef) {
      const wrapRect = wrapRef.getBoundingClientRect();
      const navNodeWidth = navRef.getBoundingClientRect().width;
      const newNodeWidth = newRef.getBoundingClientRect().width;
      const tabNodes = ulRef.childNodes;
      // find the first tab with "invisible" border
      const tabIndex = Array.from(tabNodes).findIndex((tabNode: any) => {
        const tabNodeRect = tabNode.getBoundingClientRect();
        return tabNodeRect.right + navNodeWidth + newNodeWidth >= wrapRect.right;
      });
      this.setState({
        tabAlignRightMenuIndex: tabIndex === -1 ? null : tabIndex,
        clientWidth: this.scrollContainerRef?.current?.clientWidth ?? 0,
      });
    }
  };

  /**
   * Updates reordering status
   * @param {boolean} isReordering - defines if user is reordering tabs
   * @param {Function|undefined} callback - post update callback
   */
  setReordering = (isReordering, callback) => {
    this.setState({ isReordering }, () => {
      if (callback) {
        callback();
      }
    });
  };

  render() {
    const isScrollable = this.state.leftNav > NAVIGATION_HIDDEN && this.state.rightNav > NAVIGATION_HIDDEN;
    const { clientWidth } = this.state;
    const minWidth = this.clamp(clientWidth, 0, MAX_SESSION_WRAP_WIDTH);
    return (
      <SessionTabsRender
        isScrollable={isScrollable}
        state={this.state}
        rootRef={this.rootRef}
        wrapRef={this.wrapRef}
        scrollContainerRef={this.scrollContainerRef}
        onTabRenamed={this.onTabRenamed}
        ulRef={this.ulRef}
        makeTabVisible={this.makeTabVisible}
        setReordering={this.setReordering}
        navRef={this.navRef}
        newRef={this.newRef}
        onNavigationStart={this.onNavigationStart}
        onNavigationStop={this.onNavigationStop}
        windowResizeHandler={this.windowResizeHandler}
        minWidth={minWidth}
        {...this.props}
      />
    );
  }
}

const SessionTabsRender = (props) => {
  const {
    items,
    activeItemId,
    activateTab,
    createTab,
    removeActiveSession,
    cloneActiveSession,
    sessionsCount,
    allowCreate,
    allowEdit,
    allowDnd,
    navigateToDejavuFamily,
    getShortcutCombination,
    changeDefaultSessionTemplate,
    activeSessionId,
    swapSession,
    onRunATopUp,
    onEditATopUpSearchDate,
    aTopUpSearchDate,
    dropdownOptions,
    contextMenuOptions,
    onDropdownAction,
    state,
    isScrollable,
    rootRef,
    wrapRef,
    scrollContainerRef,
    onTabRenamed,
    ulRef,
    makeTabVisible,
    setReordering,
    navRef,
    newRef,
    onNavigationStart,
    onNavigationStop,
    windowResizeHandler,
    minWidth
  } = props;

  const [css] = useStyletron();

  const { tabAlignRightMenuIndex, isReordering } = state;

  const tabsNextPopoverRef = useRef(null);

  const { width, height, ref } = useResizeDetector<HTMLDivElement>({ refreshMode: 'debounce', refreshRate: 100, skipOnMount: false });

  const sessionsLeftNav = () => {
    return sessionsNav('left');
  }

  const sessionsRightNav = () => {
    return sessionsNav('right');
  }

  const sessionsNav = (direction) => {
    const type = `${direction}Nav`;
    const arrowType = direction === 'left' ? 'backward' : 'forward';
    const title = `Scroll sessions ${arrowType}`;
    if (state[type] < NAVIGATION_ACTIVE) {
      onNavigationStop();
    }
    const startHandler = state[type] === NAVIGATION_INACTIVE ? null : onNavigationStart;
    const stopHandler = state[type] === NAVIGATION_INACTIVE ? null : onNavigationStop;
    let retval = null;
    if (state[type] !== NAVIGATION_HIDDEN) {
      const disabledCls = state[type] === NAVIGATION_INACTIVE ? ' ' + "disabled" : '';
      retval = (
        <span
          className={css({
            flex: "0 0 1.5em",
            minWidth: "0",
            minHeight: "0",
            textAlign: "center",
            cursor: "pointer",
            lineHeight: "1.93",
            verticalAlign: "middle",
            position: "relative",
            top: "1rem",
            padding: "0.25rem",
            display: "inline-block",
            height: "100%",
            zIndex: "1",
            margin: type === "leftNav" ? "-1rem 0 0 0.5rem" : "-1rem 0.5rem 0 0",
            borderRight: type === "leftNav" ? "1px solid var(--epods--color-border-light)" : undefined,
            paddingRight: type === "leftNav" ? "5px" : undefined,
            borderLeft: type === "rightNav" ? "1px solid var(--epods--color-border-light)" : undefined,
            paddingLeft: type === "rightNav" ? "5px" : undefined,
            color: state[type] === NAVIGATION_INACTIVE ? "#bbb" : undefined,
            textShadow: state[type] === NAVIGATION_INACTIVE ? "1px 1px 0 #fff" : undefined,
            ":hover": state[type] === NAVIGATION_INACTIVE ? {
              backgroundImage: "inherit",
              color: "#ccc",
              cursor: "default",
            } : {}
          })}
          title={title}
          onMouseDown={startHandler}
          onMouseUp={stopHandler}
          data-dir={direction}
        >
          <Icon
            icon={`keyboard_arrow_${direction}`}
            className={css({
              position: "relative",
              lineHeight: "normal",
              marginTop: "8px",
            })}
          />
        </span>
      );
    }
    return retval;
  }

  useEffect(() => {
    if (width) {
      windowResizeHandler();
    }
  }, [width]);

  return (
    <div ref={ref}>
      <span id="tabs-next-popover-mount-node" ref={tabsNextPopoverRef} />
      <div className={css({
        display: "flex",
        flex: "1 1 auto",
        minWidth: "0",
        minHeight: "0",
        pointerEvents: "none",
        height: "38px",
      })} ref={rootRef}>
        <div
          className={css({
            display: "flex",
            maxWidth: "100%",
            border: isReordering ? "1px solid var(--epods--color-blue-700)" : "1px solid var(--epods--color-border-light)",
          })}
          ref={wrapRef}
        >
          <div className={css({
            flex: "0 0 auto",
            margin: "0",
            padding: "0",
            pointerEvents: "all",
            backgroundColor: "var(--epods--color-white)",
            zIndex: "1",
            userSelect: "none",
            ":hover": {
              backgroundColor: "var(--epods--color-grey-100)"
            }
          })}>
            {
              /* Left navigation button */
              sessionsLeftNav()
            }
          </div>

          <div
            id='sessionsWrap'
            className={css({
              flex: "0 1 auto",
              border: "0",
              overflow: "hidden",
              minHeight: "0",
              height: "90vh",
            })}
            ref={scrollContainerRef}
            style={{ minWidth: `${minWidth}px` }}
          >
            <TabMenu
              popoverRef={tabsNextPopoverRef.current}
              createTab={createTab}
              activateTab={activateTab}
              onTabRenamed={onTabRenamed}
              items={items}
              activeItemId={activeItemId}
              isScrollable={isScrollable}
              allowCreate={allowCreate}
              allowEdit={allowEdit}
              allowDnd={allowDnd}
              sessionsCount={sessionsCount}
              removeActiveSession={removeActiveSession}
              cloneActiveSession={cloneActiveSession}
              navigateToDejavuFamily={navigateToDejavuFamily}
              tabAlignRightMenuIndex={tabAlignRightMenuIndex}
              ref={ulRef}
              activeSessionId={activeSessionId}
              makeTabVisible={makeTabVisible}
              swapSession={swapSession}
              onRunATopUp={onRunATopUp}
              onEditATopUpSearchDate={onEditATopUpSearchDate}
              aTopUpSearchDate={aTopUpSearchDate}
              isReordering={isReordering}
              setReordering={setReordering}
              dropdownOptions={dropdownOptions}
              contextMenuOptions={contextMenuOptions}
              onDropdownAction={onDropdownAction}
            />
          </div>

          <div className={css({
            flex: "0 0 auto",
            margin: "0",
            padding: "0",
            pointerEvents: "all",
            backgroundColor: "var(--epods--color-white)",
            zIndex: "1",
            userSelect: "none",
            ":hover": {
              backgroundColor: "var(--epods--color-grey-100)"
            }
          })} ref={navRef}>
            {
              /* Right navigation button */
              sessionsRightNav()
            }
          </div>

          {allowCreate && (
            <div
              className={css({
                flex: "0 0 auto",
                padding: "0",
                pointerEvents: "all",
                backgroundColor: "var(--epods--color-bg)",
                borderLeft: "1px solid var(--epods--color-border-light)"
              })}
              ref={newRef}
            >
              <NewTab
                createTab={createTab}
                getShortcutCombination={getShortcutCombination}
                allowCreate={allowCreate}
                changeDefaultSessionTemplate={changeDefaultSessionTemplate}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SessionTabs;
