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
				textOverflow: 'ellipsis',
				whiteSpace: 'nowrap',
				overflow: 'hidden',
				wordBreak: 'keep-all',
				height: '28px',
			})}`}
		>
			{title}
		</div>
	);
};

const COLLAPSED_PANEL_HEIGHT = 100;
const EXPANDED_PANEL_HEIGHT = 400;

const PanelResizer = props => {
	const { items } = props;
	const [css] = useStyletron();
	const containerRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const handleResize = () => {
			const container = containerRef.current;
			if (container) {
				console.log('container.scrollHeight:', container.scrollHeight);

				console.log('container.clientHeight:', container.clientHeight);

				let isOverflow = container.scrollHeight > container.clientHeight;
				console.log('Overflow:', isOverflow);

				if (isOverflow) {
					// Reduce the with of the biggest item 24px until it is not overflowing anymore
				}
			}
		};

		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
		};
	}, []);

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
