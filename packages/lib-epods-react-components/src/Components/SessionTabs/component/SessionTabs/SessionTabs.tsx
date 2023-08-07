// @ts-nocheck
import PropTypes from 'prop-types';
import React, { Component } from 'react';
import classes from './SessionTabs.scss';
import './SessionTabs.scss';
import { observer } from 'mobx-react';
import { clamp } from 'lodash-es';
import { Icon } from '../../../../Components';
import TabMenu from './TabMenu/TabMenu';
import NewTab from './NewTab/NewTab';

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
class SessionTabs extends Component {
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
    window.addEventListener('resize', this.windowResizeHandler, opts);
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
    window.removeEventListener('resize', this.windowResizeHandler, opts);
  }

  /**
   * Fired when SessionTabs is rerendered because of fresh props.
   *
   * @memberOf SessionTabs
   */
  UNSAFE_componentWillUpdate(nextProps) {
    const { itemsLength } = this.props;
    if (itemsLength !== nextProps.itemsLength) {
      // Use setTimeout with 0 timeout, so remeasuring can take place out of original flow
      const timeout = setTimeout(() => {
        this.remeasure(nextProps.itemsLength > itemsLength);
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
    this.setState({
      leftNav: leftNav,
      rightNav: rightNav,
      scrollLeft: scrollLeft,
      clientWidth: clamp(ulWidth, 0, scrollContainerWidth),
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

  /**
   * Handler for stopping navigation of hidden sessions in session bar.
   *
   * @param {any} e
   * @memberOf SessionTabs
   */
  onNavigationStop = (e) => {
    clearInterval(this.intervalObj);
  };

  /**
   * Navigate left to display hidden sessions.
   *
   * @returns {React.Element}
   * @memberOf SessionTabs
   */
  sessionsLeftNav() {
    return this.sessionsNav('left');
  }

  /**
   * Navigate right to display hidden sessions.
   *
   * @returns {React.Element}
   * @memberOf SessionTabs
   */
  sessionsRightNav() {
    return this.sessionsNav('right');
  }

  /**
   * Navigate left/right to display hidden sessions.
   *
   * @param {string} direction - left or right
   * @returns {React.Element}
   * @memberOf SessionTabs
   */
  sessionsNav(direction) {
    const type = `${direction}Nav`;
    const arrowType = direction === 'left' ? 'backward' : 'forward';
    const title = `Scroll sessions ${arrowType}`;
    const state = this.state[type];
    if (state < NAVIGATION_ACTIVE) {
      this.onNavigationStop();
    }
    const startHandler = state === NAVIGATION_INACTIVE ? null : this.onNavigationStart;
    const stopHandler = state === NAVIGATION_INACTIVE ? null : this.onNavigationStop;
    let retval = null;
    if (state !== NAVIGATION_HIDDEN) {
      const disabledCls = state === NAVIGATION_INACTIVE ? ' ' + "disabled" : '';
      const cls = `${classes[type]}${disabledCls}`;
      retval = (
        <span
          className={cls}
          title={title}
          onMouseDown={startHandler}
          onMouseUp={stopHandler}
          data-dir={direction}
          ref={type}
        >
          <Icon
            icon={`keyboard_arrow_${direction}`}
            style={{ verticalAlign: 'text-top', fontSize: '24px' }}
          />
        </span>
      );
    }
    return retval;
  }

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
      const tabIndex = Array.from(tabNodes).findIndex((tabNode) => {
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
    } = this.props;
    const isScrollable =
      this.state.leftNav > NAVIGATION_HIDDEN && this.state.rightNav > NAVIGATION_HIDDEN;
    const { tabAlignRightMenuIndex, isReordering, clientWidth } = this.state;
    const minWidth = clamp(clientWidth, 0, MAX_SESSION_WRAP_WIDTH);

    return (
      <div className={`root sessionTabsRoot`} ref={this.rootRef}>
        <div
          className={`wrap ${isReordering ? "reordering" : ""}`}
          ref={this.wrapRef}
        >
          <div className="nav">
            {
              /* Left navigation button */
              this.sessionsLeftNav()
            }
          </div>

          <div
            className={"sessionsWrap"}
            ref={this.scrollContainerRef}
            style={{ minWidth: `${minWidth}px` }}
          >
            <TabMenu
              createTab={createTab}
              activateTab={activateTab}
              onTabRenamed={this.onTabRenamed}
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
              ref={this.ulRef}
              activeSessionId={activeSessionId}
              makeTabVisible={this.makeTabVisible}
              swapSession={swapSession}
              onRunATopUp={onRunATopUp}
              onEditATopUpSearchDate={onEditATopUpSearchDate}
              aTopUpSearchDate={aTopUpSearchDate}
              isReordering={this.state.isReordering}
              setReordering={this.setReordering}
              dropdownOptions={dropdownOptions}
              contextMenuOptions={contextMenuOptions}
              onDropdownAction={onDropdownAction}
            />
          </div>

          <div className="nav" ref={this.navRef}>
            {
              /* Right navigation button */
              this.sessionsRightNav()
            }
          </div>

          {allowCreate && (
            <div className="sessionNew" ref={this.newRef}>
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
    );
  }
}

SessionTabs.propTypes = {
  items: PropTypes.object.isRequired,
  itemsLength: PropTypes.number.isRequired,
  activateTab: PropTypes.func.isRequired,
  createTab: PropTypes.func,
  activeItemId: PropTypes.number.isRequired,
  getShortcutCombination: PropTypes.func.isRequired,
  removeActiveSession: PropTypes.func.isRequired,
  cloneActiveSession: PropTypes.func.isRequired,
  allowCreate: PropTypes.bool.isRequired,
  sessionsCount: PropTypes.number,
  changeDefaultSessionTemplate: PropTypes.func,
  navigateToDejavuFamily: PropTypes.func.isRequired,
  activeSessionId: PropTypes.number.isRequired,
  swapSession: PropTypes.func.isRequired,
  onRunATopUp: PropTypes.func,
  onEditATopUpSearchDate: PropTypes.func,
  aTopUpSearchDate: PropTypes.string,
};

export default SessionTabs;
