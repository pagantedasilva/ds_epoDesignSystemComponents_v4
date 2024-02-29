import React, { useRef, useEffect, useState } from 'react';
import { useStyletron } from '../../../../Themes';
import { PanelResizerHandle } from './PanelResizerHandle';

import DrawerItem from '../DrawerItem/DrawerItem';
import { Settings } from '../../../../Icons/Settings';
import { DropdownButton } from '../../../../Components';
import { useResizeDetector } from 'react-resize-detector';

const COLLAPSED_PANEL_HEIGHT = 72;
const EXPANDED_PANEL_HEIGHT = 900;
const RESIZE_STEP = 48; // 44px from the drawer panel height + 4px gap

const MINIMUM_TEXT_LENGHT = 54;
const MAXIMUM_TEXT_LENGHT = 314;
const TEXT_RESPONSIVE_STEP = 10;

type Axis = 'x' | 'y';

const checkIfOverflow = (direction: Axis, containerRef) => {
	const container = containerRef.current;
	if (container) {
		if (direction === 'x') {
			return container.scrollWidth > container.clientWidth;
		} else if (direction === 'y') {
			return container.scrollHeight > container.clientHeight;
		}
	}
	return false;
};

const PanelResizerContainer = props => {
	const { items } = props;
	const [css] = useStyletron();

	// TODO: unify containerRef and itemsContainerRef on a single useRef
	// const containerRef = useRef<HTMLDivElement | null>(null);
	const itemsContainerRef = useRef<HTMLDivElement | null>(null);

	const [isResizing, setIsResizing] = useState(false);
	const [draggedPanelHeight, setDraggedPanelHeight] = useState(COLLAPSED_PANEL_HEIGHT);

	const [currentBreakpoint, setCurrentBreakpoint] = useState(0);

	// This ref is used to know if the items are decreasing TODO: Review if it is the best solution
	const prevItemsRef = useRef(items);
	// This ref is used to know if the panel height is increasing. TODO: Review if it is the best solution
	const prevDraggedPanelHeight = useRef(draggedPanelHeight);

	const [overflowingItems, setOverflowingItems] = useState<Element[]>([]);

	const [textLenght, setTextLength] = useState(MAXIMUM_TEXT_LENGHT);

	const { width, height, ref: containerRef } = useResizeDetector<HTMLDivElement>({
		refreshMode: 'debounce',
		refreshRate: 100,
		skipOnMount: false,
	});

	useEffect(() => {
		// Main responsive effect: It handles the breakpoint based on the items overflow
		const handleOverflowCheck = () => {
			let axis: Axis = draggedPanelHeight > COLLAPSED_PANEL_HEIGHT ? 'y' : 'x';
			let isOverflow = checkIfOverflow(axis, containerRef);

			if (isOverflow && currentBreakpoint < 5) {
				if (currentBreakpoint === 1 && textLenght > MINIMUM_TEXT_LENGHT) {
					setTextLength(prevLength => prevLength - TEXT_RESPONSIVE_STEP);
				} else {
					setCurrentBreakpoint(prevBreakpoint => prevBreakpoint + 1);
				}
			} else if (
				currentBreakpoint > 0 &&
				(items.length < prevItemsRef.current.length || draggedPanelHeight > prevDraggedPanelHeight.current) // Asserts decreasing items or increasing panel height. TODO: Review if it is the best solution
			) {
				setCurrentBreakpoint(prevBreakpoint => {
					// This condition is checked here instead next to the setter due to js asyncronism bug
					if (prevBreakpoint - 1 === 1) {
						setTextLength(MAXIMUM_TEXT_LENGHT);
					}
					return prevBreakpoint - 1;
				});
			}
			prevItemsRef.current = items;
			prevDraggedPanelHeight.current = draggedPanelHeight;
		};

		handleOverflowCheck();
		// TODO: Check an alternative to the interval
		const interval = setInterval(handleOverflowCheck, 3000);

		// Secondary effects based on the current breakpoint
		// In the 5th breakpoint, it checks the overflowing items and populates an array to use it in the dropdown
		const checkOverflowingItems = () => {
			const container = itemsContainerRef.current;
			if (container) {
				const containerRect = container.getBoundingClientRect();
				// TODO: check if there is a better method than populating a list of HTML items
				const htmlItems = Array.from(container.children);
				const overflowing = htmlItems.filter(item => {
					const itemRect = item.getBoundingClientRect();
					return itemRect.right > containerRect.right || itemRect.bottom > containerRect.bottom;
				});
				setOverflowingItems(overflowing);
			}
		};

		switch (currentBreakpoint) {
			case 1:
				// Algorithm to decrease the width of the elements TODO
				break;
			case 5:
				// Algorithm to decrease the width of the elements
				checkOverflowingItems();
				break;
		}

		return () => clearInterval(interval);
	}, [items, currentBreakpoint, textLenght, draggedPanelHeight, width]);

	useEffect(() => {
		/**
		 * Handles end of resizing
		 */
		const onMouseUp = () => {
			if (isResizing) {
				setIsResizing(false);
			}
		};

		/**
		 * Handles search panel resizing
		 * @param {MouseEvent} e
		 */
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const onMouseMove = (e: any) => {
			if (!isResizing) {
				return;
			}

			// This handles the resizing steps
			const draggedWidth = window.innerHeight - e.clientY;
			const initialStep = COLLAPSED_PANEL_HEIGHT + RESIZE_STEP;
			const roundedWidth = initialStep + Math.floor((draggedWidth - initialStep) / RESIZE_STEP) * RESIZE_STEP;

			if (roundedWidth <= COLLAPSED_PANEL_HEIGHT) {
				setDraggedPanelHeight(COLLAPSED_PANEL_HEIGHT);
			} else if (roundedWidth >= EXPANDED_PANEL_HEIGHT) {
				setDraggedPanelHeight(EXPANDED_PANEL_HEIGHT);
			} else if (roundedWidth > COLLAPSED_PANEL_HEIGHT && roundedWidth < EXPANDED_PANEL_HEIGHT) {
				setDraggedPanelHeight(roundedWidth);
			}
		};

		window.addEventListener('mousemove', onMouseMove);
		window.addEventListener('mouseup', onMouseUp);

		// component did unmount
		return () => {
			window.removeEventListener('mousemove', onMouseMove);
			window.removeEventListener('mouseup', onMouseUp);
		};
	}, [isResizing]);

	// TODO: Handle isCollapsed status on the chevron button
	const [isCollapsed, setIsCollapsed] = useState(false);

	const handleResizeToggle = () => {
		setDraggedPanelHeight(isCollapsed ? EXPANDED_PANEL_HEIGHT : COLLAPSED_PANEL_HEIGHT);
	};

	const onStartResizing = (e: React.MouseEvent<HTMLDivElement>) => {
		e.preventDefault();
		setIsResizing(true);
	};

	const onStopResizing = (e: React.MouseEvent<HTMLDivElement>) => {
		e.preventDefault();
		setIsResizing(false);
	};

	return (
		<div
			ref={containerRef}
			className={css({
				display: 'flex',
				flexDirection: 'column',
				gap: '4px',
				padding: '8px',
				width: '100%',
				height: `${draggedPanelHeight}px`,
				overflow: 'hidden',
				backgroundColor: '#f5f5f5',
			})}
		>
			<PanelResizerHandle
				type={'horizontal'}
				onStartResizing={onStartResizing}
				handleResizeToggle={handleResizeToggle}
				isCollapsed={true}
			/>
			<div
				className={css({
					display: 'flex',
					gap: '4px',
					width: '100%',
					flexWrap: draggedPanelHeight > COLLAPSED_PANEL_HEIGHT ? 'wrap' : 'nowrap',
					maxHeight: '100%',
				})}
				ref={itemsContainerRef}
			>
				<Settings size="32px" />
				{items?.map((item, index) => {
					return (
						<>
							{/* Renders the dropdown on 5th breakpoint before the latest visible drawer */}
							{currentBreakpoint === 5 && index === items.length - overflowingItems.length && (
								<div
									className={css({
										height: '44px',
										display: 'flex',
										justifyContent: 'center',
										alignItems: 'center',
									})}
								>
									<DropdownButton
										popoverListOverrides={{ List: { props: { 'data-testid': 'test id list' } } }}
										showArrow={true}
										icon={undefined}
										size={'default'}
										isLoading={false}
										popoverPlacement={'topRight'}
										ignoreBoundary={true}
										disabled={false}
										isPopoverOpen={false}
										closeOnScroll={false}
										theme={'tertiary-phantom'}
										multiselect={false}
										styleListContainer={undefined}
										onItemSelect={(item: any) => console.log('selected item', item)}
										items={overflowingItems.map((item: any, index) => ({
											label: item.id,
											icon: false,
											id: `option-${index + 1}`,
										}))}
										popoverOverrides={undefined}
									>
										{`+${overflowingItems.length}`}
									</DropdownButton>
								</div>
							)}

							<DrawerItem
								key={index}
								id={item.id}
								title={item.name}
								className="drawer-item"
								currentBreakpoint={currentBreakpoint}
								hidden={currentBreakpoint === 5 && index >= items.length - overflowingItems.length} // Hides the drawers are oveflowing in the 5th breakpoint
								textLenght={textLenght}
							/>
						</>
					);
				})}
			</div>
		</div>
	);
};

export default PanelResizerContainer;
