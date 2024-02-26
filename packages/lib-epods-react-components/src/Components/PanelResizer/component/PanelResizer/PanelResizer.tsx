import React, { useRef, useEffect, useState } from 'react';
import { useStyletron } from '../../../../Themes';
import { PanelResizerHandle } from './PanelResizerHandle';

import DrawerItem from '../DrawerItem/DrawerItem';
import { Settings } from '../../../../Icons/Settings';
import { DropdownButton } from '../../../../Components';

const COLLAPSED_PANEL_HEIGHT = 100;
const EXPANDED_PANEL_HEIGHT = 500;
const CURRENT_BREAKPOINT = 0;
const BREAKPOINTS_DEFINITION = [
	'0_NO_OVERFLOW',
	'1_PUSH_TEXT',
	'2_HIDE_MIDDLE_BUTTON',
	'3_HIDE_DOCS',
	'4_HIDE_LEFT_BUTTON',
	'5_COLLAPSED',
];

const checkIfOverflow = (direction: 'x' | 'y', containerRef) => {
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

const PanelResizer = props => {
	const { items, overrideCurrentBreakpoint } = props;
	const [css] = useStyletron();
	const containerRef = useRef<HTMLDivElement | null>(null);
	const itemsContainerRef = useRef<HTMLDivElement | null>(null);

	// const [maxItemWidth, setMaxItemWidth] = useState<number | undefined>(undefined);

	const [currentBreakpoint, setCurrentBreakpoint] = useState(
		overrideCurrentBreakpoint !== undefined ? overrideCurrentBreakpoint : 0,
	);

	// TODO: Delete when breakpoint slider is not needed
	useEffect(() => {
		if (overrideCurrentBreakpoint !== undefined) {
			setCurrentBreakpoint(overrideCurrentBreakpoint);
		}
	}, [overrideCurrentBreakpoint]);

	const prevItemsRef = useRef(items);

	const [underflowingItems, setUnderflowingItems] = useState([]);
	const [overflowingItems, setOverflowingItems] = useState([]);

	console.log('overflowingItems', overflowingItems);
	console.log('underflowingItems', underflowingItems);

	useEffect(() => {
		// Main responsive effect: It handles the breakpoint based on the items overflow
		const handleOverflowCheck = () => {
			let isOverflow = checkIfOverflow('x', containerRef);
			if (isOverflow && currentBreakpoint < 5) {
				setCurrentBreakpoint(prevBreakpoint => prevBreakpoint + 1);
			} else if (currentBreakpoint > 0 && items.length < prevItemsRef.current.length) {
				setCurrentBreakpoint(prevBreakpoint => prevBreakpoint - 1);
			}
			prevItemsRef.current = items;
		};

		handleOverflowCheck();
		const interval = setInterval(handleOverflowCheck, 3000);

		// Secondary effects based on the current breakpoint
		const checkOverflow = () => {
			const container = itemsContainerRef.current;
			if (container) {
				const containerRect = container.getBoundingClientRect();
				const htmlItems = Array.from(container.children);
				const overflowing = htmlItems.filter(item => {
					const itemRect = item.getBoundingClientRect();
					return itemRect.right > containerRect.right || itemRect.bottom > containerRect.bottom;
				});
				setOverflowingItems(overflowing);
				setUnderflowingItems(items.slice(0, items.length - overflowingItems.length - 1));
			}
		};

		switch (currentBreakpoint) {
			case 1:
				// Algorithm to decrease the width of the elements
				break;
			case 5:
				// Algorithm to decrease the width of the elements
				let isOverflow = checkIfOverflow('x', containerRef);
				checkOverflow();
				break;
		}

		return () => clearInterval(interval);
	}, [items, currentBreakpoint]);

	// useEffect(() => {
	// 	const handleResize = async () => {
	// 		const container = containerRef.current;
	// 		if (container) {
	// 			let isOverflow = container.scrollHeight > container.clientHeight;

	// 			while (isOverflow) {
	// 				// First, iterate through each element and find the width of the maximum width item
	// 				const items = container.getElementsByClassName('drawer-item');
	// 				let currentMaxWidth = 0;

	// 				for (let i = 0; i < items.length; i++) {
	// 					const item = items[i] as HTMLElement; // Cast to HTMLElement
	// 					const itemWidth = item.clientWidth;

	// 					if (itemWidth > currentMaxWidth) {
	// 						currentMaxWidth = itemWidth;
	// 					}
	// 				}

	// 				console.log('Current max width:', currentMaxWidth);

	// 				// Set the value of that item and only that item -64px WIDTH_DECREMENT
	// 				if (currentMaxWidth > 64) {
	// 					setMaxItemWidth(currentMaxWidth - 64);
	// 				}

	// 				// Update the width of the biggest item
	// 				const biggestItem = Array.from(items).find(
	// 					item => (item as HTMLElement).clientWidth === currentMaxWidth,
	// 				);
	// 				if (biggestItem) {
	// 					(biggestItem as HTMLElement).style.width = `${maxItemWidth}px`;
	// 				}

	// 				const TIMEOUT = 2;
	// 				console.log(`Waiting for ${TIMEOUT} seconds...`);
	// 				await new Promise(resolve => setTimeout(resolve, TIMEOUT));

	// 				// Check overflow again after reducing width
	// 				isOverflow = container.scrollHeight > container.clientHeight;
	// 			}
	// 		}
	// 	};

	// 	window.addEventListener('resize', handleResize);

	// 	return () => {
	// 		window.removeEventListener('resize', handleResize);
	// 	};
	// }, [maxItemWidth]);

	const [isResizing, setIsResizing] = useState(false);
	const [draggedPanelHeight, setDraggedPanelHeight] = useState(COLLAPSED_PANEL_HEIGHT);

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

			const draggedWidth = window.innerHeight - e.clientY;

			if (draggedWidth <= COLLAPSED_PANEL_HEIGHT) {
				setDraggedPanelHeight(COLLAPSED_PANEL_HEIGHT);
			} else if (draggedWidth >= EXPANDED_PANEL_HEIGHT) {
				setDraggedPanelHeight(EXPANDED_PANEL_HEIGHT);
			} else if (draggedWidth > COLLAPSED_PANEL_HEIGHT && draggedWidth < EXPANDED_PANEL_HEIGHT) {
				setDraggedPanelHeight(draggedWidth);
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
				flexWrap: 'nowrap',
				height: `${draggedPanelHeight}px`,
				overflow: 'hidden',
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
				})}
				ref={itemsContainerRef}
			>
				<Settings size="32px" />

				{items?.map((item, index) => {
					return (
						<DrawerItem
							key={index}
							id={item.id}
							title={item.name}
							className="drawer-item"
							currentBreakpoint={currentBreakpoint}
						/>
					);
				})}
				{currentBreakpoint === 5 && (
					<div
						className={css({
							height: '24px',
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
								label: 'test',
								icon: false,
								id: `option-${index + 1}`,
							}))}
							popoverOverrides={undefined}
						>
							{`+${overflowingItems.length}`}
						</DropdownButton>
					</div>
				)}
			</div>
			{currentBreakpoint === 5 && (
				<div
					className={css({
						height: '24px',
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
		</div>
	);
};

export default PanelResizer;
