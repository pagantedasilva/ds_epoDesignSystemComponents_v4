import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { TButton } from '../../../Button';
import { focusRingInset } from '../../../../Themes/base/focusRing';
import { useResizeDetector } from 'react-resize-detector';
import { useStyletron } from '../../../../Themes';
import { TabMenu } from './TabMenu/TabMenu';
import { NewTab } from './NewTab/NewTab';
import meta from '../../../../meta-data.json';

const NAVIGATION_ACTIVE = 1;
const NAVIGATION_DISABLED = 0;
const NAVIGATION_HIDDEN = -1;
const SCROLL_INCREMENT = 100;

const TabsNext = (props) => {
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
		phantom,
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
		onRunATopUp,
		onEditATopUpSearchDate,
		aTopUpSearchDate,
		isScrollable,
		minWidth,
	} = props;

	const scrollContainerRef = useRef<HTMLInputElement>(null);
	const rootRef = useRef<HTMLInputElement>(null);
	const wrapRef = useRef<HTMLInputElement>(null);
	const ulRef = useRef<HTMLInputElement>(null);
	const newRef = useRef<HTMLInputElement>(null);
	const navRef = useRef<HTMLInputElement>(null);
	const tabsNextPopoverRef = useRef<HTMLInputElement>(null);

	const [css] = useStyletron();

	const intervalObj = useRef<any>(null);
	const prevItems = useRef(props.items);

	const [state, setState] = useState<{
		leftNav: number;
		rightNav: number;
		scrollLeft: number;
		tabAlignRightMenuIndex: number | null;
		clientWidth: number;
		isReordering: boolean;
		showOptions: boolean;
	}>({
		leftNav: NAVIGATION_HIDDEN,
		rightNav: NAVIGATION_HIDDEN,
		scrollLeft: 0,
		tabAlignRightMenuIndex: null,
		clientWidth: 0,
		isReordering: false,
		showOptions: true,
	});

	useEffect(() => {
		const timeout = setTimeout(() => {
			makeActiveTabVisible();
			clearTimeout(timeout);
		}, 1500);
	}, []);

	/**
	 * Makes an active tab visible on mount phase
	 */
	const makeActiveTabVisible = () => {
		const tabIndex = items.findIndex((item) => item.id === activeItemId);
		if (tabIndex !== -1) {
			makeTabVisible(tabIndex + 1);
		} else {
			remeasure(false);
		}
	};

	useEffect(() => {
		const isNewSession = props.items.length > prevItems.current.length;

		if (props.items.length !== prevItems.current.length) {
			const timeout = setTimeout(() => {
				remeasure(isNewSession);
				clearTimeout(timeout);
			}, 50);
		}

		prevItems.current = props.items;
	}, [items]);

	// Handles when enable or disable navButtons when dragging and dropping
	useEffect(() => {
		updateNavButtonsStatus();
	}, [swapSession, items]);

	const updateNavButtonsStatus = () => {
		if (scrollContainerRef.current && ulRef.current) {
			setState({
				...state,
				leftNav: scrollContainerRef.current.scrollLeft > 0 ? NAVIGATION_ACTIVE : NAVIGATION_DISABLED,
				rightNav:
					scrollContainerRef.current.clientWidth + scrollContainerRef.current.scrollLeft >=
					ulRef?.current?.clientWidth
						? NAVIGATION_DISABLED
						: NAVIGATION_ACTIVE,
				scrollLeft: scrollContainerRef.current.scrollLeft,
				clientWidth: scrollContainerRef?.current?.clientWidth ?? 0,
			});
		}
	};

	const makeTabVisible = (tabIndex) => {
		const ulRefCurrent = ulRef.current;
		const scrollContainerRefCurrent = scrollContainerRef.current;
		if (ulRefCurrent && scrollContainerRefCurrent) {
			const tabElement = ulRefCurrent.querySelector(`li:nth-of-type(${tabIndex})`) as HTMLElement;
			if (tabElement) {
				const containerLeft = scrollContainerRefCurrent.scrollLeft;
				const containerRight = containerLeft + scrollContainerRefCurrent.clientWidth;
				const tabLeft = tabElement.offsetLeft;
				const tabRight = tabLeft + tabElement.clientWidth;

				// Check if the tab is outside the visible area on the right side
				if (tabRight > containerRight) {
					const offset = tabRight - scrollContainerRefCurrent.clientWidth;
					const rightNav =
						scrollContainerRefCurrent.clientWidth + offset >= ulRefCurrent.clientWidth
							? NAVIGATION_DISABLED
							: NAVIGATION_ACTIVE;
					scrollContainerRefCurrent.scrollLeft = offset;
					setState({
						...state,
						scrollLeft: scrollContainerRefCurrent.scrollLeft,
						rightNav,
						leftNav: NAVIGATION_ACTIVE,
					});
				}

				// Check if the tab is outside the visible area on the left side
				else if (tabLeft < containerLeft) {
					const offset = tabLeft;
					const leftNav = offset <= 0 ? NAVIGATION_DISABLED : NAVIGATION_ACTIVE;
					scrollContainerRefCurrent.scrollLeft = offset;
					setState({
						...state,
						scrollLeft: scrollContainerRefCurrent.scrollLeft,
						leftNav,
						rightNav: NAVIGATION_ACTIVE,
					});
				}
			}
		}
	};

	const windowResizeHandler = () => {
		typeof remeasure === 'function' && remeasure(false);
	};

	// Handles when a navButton is pressed
	const onNavigationStart = (direction) => {
		intervalObj.current = setInterval(() => {
			if (scrollContainerRef.current && ulRef.current) {
				if (direction === 'left') {
					scrollContainerRef.current.scrollLeft -= SCROLL_INCREMENT;
				} else {
					scrollContainerRef.current.scrollLeft += SCROLL_INCREMENT;
				}

				updateNavButtonsStatus();
			}
		}, 50);
	};

	// Handles when a navButton is released
	const onNavigationStop = () => {
		clearInterval(intervalObj.current);
	};

	const clamp = (number, boundOne, boundTwo) => {
		if (!boundTwo) {
			return Math.max(number, boundOne) === boundOne ? number : boundOne;
		} else if (Math.min(number, boundOne) === number) {
			return boundOne;
		} else if (Math.max(number, boundTwo) === number) {
			return boundTwo;
		}
		return number;
	};

	const remeasure = (newSession = false) => {
		if (!rootRef?.current || !wrapRef?.current || !ulRef?.current || !scrollContainerRef?.current) {
			setState({
				...state,
				scrollLeft: 0,
				leftNav: NAVIGATION_HIDDEN,
				rightNav: NAVIGATION_HIDDEN,
				clientWidth: scrollContainerRef?.current?.clientWidth ?? 0,
			});
			return;
		}

		const tabsWrapElement = rootRef.current.querySelector('#sessionsWrap') as HTMLElement;

		tabsWrapElement.style.minWidth = '0px';

		const ulRefCurrent = ulRef.current;
		const scrollContainerRefCurrent = scrollContainerRef.current;

		// Show/hide/disable/enable left and right nav buttons for sessions
		let leftNav, rightNav;
		let scrollLeft = 0;
		const scrollContainerWidth = scrollContainerRefCurrent.clientWidth;
		const ulWidth = ulRefCurrent.clientWidth;
		if (scrollContainerRefCurrent.getBoundingClientRect().width >= ulRefCurrent.getBoundingClientRect().width) {
			leftNav = NAVIGATION_HIDDEN;
			rightNav = NAVIGATION_HIDDEN;
		} else if (newSession) {
			scrollLeft = ulWidth - scrollContainerWidth;
			if (scrollLeft < 0) scrollLeft = 0;
			rightNav = NAVIGATION_DISABLED;
			leftNav = NAVIGATION_ACTIVE;
			scrollContainerRefCurrent.scrollLeft = scrollLeft;
		} else {
			if (scrollContainerWidth === state.clientWidth) {
				scrollLeft = state.scrollLeft;
			} else {
				scrollLeft = state.scrollLeft === 0 ? 0 : state.scrollLeft + state.clientWidth - scrollContainerWidth;
			}
			if (scrollLeft < 0) scrollLeft = 0;
			scrollLeft = Math.ceil(scrollLeft);

			leftNav = scrollLeft > 0 ? NAVIGATION_ACTIVE : NAVIGATION_DISABLED;
			rightNav = scrollContainerWidth + scrollLeft >= ulWidth ? NAVIGATION_DISABLED : NAVIGATION_ACTIVE;

			scrollContainerRefCurrent.scrollLeft = scrollLeft;
		}
		const clientWidth = clamp(ulWidth, 0, scrollContainerWidth);
		if (leftNav === NAVIGATION_HIDDEN) {
			tabsWrapElement.style.minWidth = `${clientWidth}px`;
		}
		setState({
			...state,
			leftNav: leftNav,
			rightNav: rightNav,
			scrollLeft: scrollLeft,
			clientWidth: clientWidth,
		});
		changeTabAlignRightMenuIndex();
	};

	const changeTabAlignRightMenuIndex = () => {
		if (wrapRef.current && ulRef.current && navRef.current && newRef.current) {
			const wrapRect = wrapRef.current.getBoundingClientRect();
			const navNodeWidth = navRef.current.getBoundingClientRect().width;
			const newNodeWidth = newRef ? newRef.current.getBoundingClientRect().width : 0;
			const tabNodes = ulRef.current.childNodes;
			// find the first tab with "invisible" border
			const tabIndex = Array.from(tabNodes).findIndex((tabNode: any) => {
				const tabNodeRect = tabNode.getBoundingClientRect();
				return tabNodeRect.right + navNodeWidth + newNodeWidth >= wrapRect.right;
			});
			setState({
				...state,
				tabAlignRightMenuIndex: tabIndex === -1 ? null : tabIndex,
				clientWidth: scrollContainerRef?.current?.clientWidth ?? 0,
			});
		}
	};

	const [activeDndId, setActiveDndId] = useState(null);

	const { width, height, ref } = useResizeDetector<HTMLDivElement>({
		refreshMode: 'debounce',
		refreshRate: 100,
		skipOnMount: false,
	});

	const sessionsNav = (direction) => {
		const type = `${direction}Nav`;
		const arrowType = direction === 'left' ? 'backward' : 'forward';
		const title = `Scroll tabs ${arrowType}`;
		if (state[type] < NAVIGATION_ACTIVE) {
			onNavigationStop();
		}
		const startHandler = () => onNavigationStart(direction);
		const stopHandler = onNavigationStop;
		if (state[type] !== NAVIGATION_HIDDEN) {
			return (
				<div
					className={css({
						flex: '0 0 auto',
						display: 'flex',
						alignItems: 'center',
						pointerEvents: 'all',
					})}
					ref={navRef}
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
							children: '',
						}}
						aria-label={title}
						// TODO: Fix buttons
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

	useEffect(() => {
		if (width) {
			windowResizeHandler();
		}
	}, [width]);

	return (
		<div ref={ref} data-epo={`epo-tabs-session-${meta.version}`}>
			<span id="tabs-next-popover-mount-node" ref={tabsNextPopoverRef} />
			<div
				className={css({
					display: 'flex',
					flex: '1 1 auto',
					pointerEvents: 'none',
					maxWidth: 'max-content',
					outline: activeDndId ? '1px dashed var(--epods--color-blue-a-700)' : 'none',
				})}
				ref={rootRef}
				data-epo={`epo-tabs-session-root-${meta.version}`}
			>
				<div
					className={css({
						display: 'flex',
						maxWidth: '100%',
						overflow: 'hidden',
						backgroundColor: 'var(--epods--color-bg)',
						gap: '8px',
					})}
					ref={wrapRef}
					data-epo={`epo-tabs-session-tabs-${meta.version}`}
				>
					{/* Left navigation button */ sessionsNav('left')}

					<div
						id="sessionsWrap"
						className={css({
							flex: '0 1 auto',
							border: '0',
							overflowX: 'auto',
							overflowY: 'hidden',
							minHeight: '0',
							minWidth: `${minWidth}px`,
							'::-webkit-scrollbar': {
								display: 'none',
							},
						})}
						ref={scrollContainerRef}
					>
						<TabMenu
							isScrollable={isScrollable}
							onTabRenamed={onTabRenamed}
							makeTabVisible={makeTabVisible}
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
							onRunATopUp={onRunATopUp}
							onEditATopUpSearchDate={onEditATopUpSearchDate}
							aTopUpSearchDate={aTopUpSearchDate}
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
						/>
					</div>

					{/* Right navigation button */ sessionsNav('right')}
				</div>

				{(allowCreate || customCreate) && (
					<div
						className={css({
							flex: '0 0 auto',
							paddingLeft: '8px',
							pointerEvents: 'all',
							backgroundColor: 'var(--epods--color-bg)',
						})}
						ref={newRef}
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

export default TabsNext;
