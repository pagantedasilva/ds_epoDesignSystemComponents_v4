import React, { useRef, useEffect, useState } from 'react';
import { useStyletron } from '../../../../Themes';
import { Button } from '../../../../Components';
import { PanelResizerHandle } from './PanelResizerHandle';

const DrawerItem = props => {
	const { title } = props;
	const [css] = useStyletron();
	return (
		<div
			className={`${props.className || ''} ${css({
				backgroundColor: 'white',
				border: '2px solid rgb(176, 190, 197)',
				padding: '8px',
				gap: '8px',
				display: 'flex',
				flexDirection: 'row',
				maxHeight: '42px',
				alignItems: 'start',
			})}`}
		>
			<div
				className={`${props.className || ''} ${css({
					backgroundColor: 'grey',
					height: '24px',
					width: '24px',
				})}`}
			/>

			<div
				className={`${props.className || ''} ${css({
					backgroundColor: 'orange',
					height: '24px',
					width: '24px',
				})}`}
			/>

			<div
				className={`${props.className || ''} ${css({
					backgroundColor: 'teal',
					textOverflow: 'ellipsis',
					whiteSpace: 'nowrap',
					overflow: 'hidden',
					wordBreak: 'keep-all',
					maxWidth: '52px',
					height: '24px',
					display: 'flex',
					justifyContent: 'center',
				})}`}
			>
				{title}
			</div>

			<div
				className={`${props.className || ''} ${css({
					backgroundColor: 'grey',
					height: '24px',
					width: '24px',
				})}`}
			/>
		</div>
	);
};

const COLLAPSED_PANEL_HEIGHT = 50;
const EXPANDED_PANEL_HEIGHT = 500;

const PanelResizer = props => {
	const { items } = props;
	const [css] = useStyletron();
	const containerRef = useRef<HTMLDivElement | null>(null);

	const [maxItemWidth, setMaxItemWidth] = useState<number | undefined>(undefined);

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
	const [draggedPanelHeight, setDraggedPanelHeight] = useState(EXPANDED_PANEL_HEIGHT);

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
				backgroundColor: 'lightcyan',
				display: 'flex',
				flexDirection: 'row',
				gap: '4px',
				padding: '8px',
				flexWrap: 'wrap',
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
			{items?.map((item, index) => {
				return <DrawerItem key={index} title={item.name} className="drawer-item" />;
			})}
		</div>
	);
};

export default PanelResizer;
