import React, { forwardRef, ReactNode } from 'react';
import { DraggableSyntheticListeners, useDraggable } from '@dnd-kit/core';
import { Transform } from '@dnd-kit/utilities';

import './Draggable.module.scss';

export enum Axis {
	All,
	Vertical,
	Horizontal,
}

interface Props {
	axis?: Axis;
	dragOverlay?: boolean;
	dragging?: boolean;
	handle?: boolean;
	label?: string;
	listeners?: DraggableSyntheticListeners;
	style?: React.CSSProperties;
	buttonStyle?: React.CSSProperties;
	transform?: Transform | null;
	children?: ReactNode;
}

interface DraggableItemProps {
	label?: string;
	handle?: boolean;
	style?: React.CSSProperties;
	buttonStyle?: React.CSSProperties;
	axis?: Axis;
	top?: number;
	left?: number;
	children?: ReactNode;
}

export const Draggable = forwardRef<HTMLButtonElement, Props>(function Draggable(
	{
		axis,
		dragOverlay,
		dragging,
		handle,
		label = undefined,
		listeners,
		transform,
		style,
		buttonStyle,
		children,
		...props
	},
	ref,
) {
	return (
		<div
			className={`Draggable ${dragOverlay ? 'dragOverlay' : ''} ${dragging ? 'dragging' : ''} ${
				handle ? 'handle' : ''
			}`}
			style={
				{
					...style,
					height: 'fit-content',
					width: 'fit-content',
					'--translate-x': `${transform?.x ?? 0}px`,
					'--translate-y': `${transform?.y ?? 0}px`,
				} as React.CSSProperties
			}
		>
			<button
				{...props}
				aria-label="Draggable"
				data-cypress="draggable-item"
				{...(handle ? {} : listeners)}
				tabIndex={handle ? -1 : undefined}
				ref={ref}
				style={buttonStyle}
			>
				{handle ? (
					<div style={{ background: 'red', width: '20px', height: '50px' }} {...(handle ? listeners : {})} />
				) : null}
				{children}
			</button>
			{label ? <label>{label}</label> : null}
		</div>
	);
});

export const DraggableItem = ({ axis, label, style, top, left, handle, buttonStyle, children }: DraggableItemProps) => {
	const { attributes, isDragging, listeners, setNodeRef, transform } = useDraggable({
		id: 'draggable',
	});

	return (
		<Draggable
			ref={setNodeRef}
			dragging={isDragging}
			handle={handle}
			label={label}
			listeners={listeners}
			style={{ ...style, top, left }}
			buttonStyle={buttonStyle}
			transform={transform}
			axis={axis}
			children={children}
			{...attributes}
		/>
	);
};
