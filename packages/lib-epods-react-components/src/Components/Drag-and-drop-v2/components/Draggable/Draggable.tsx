import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import React from 'react';
import { IDummyProps } from './types';

export const Draggable = (props: IDummyProps) => {
	const { useDraggableArguments, children, ...rest } = props;
	const { attributes, listeners, setNodeRef, transform } = useDraggable(useDraggableArguments);
	const style = {
		transform: CSS.Translate.toString(transform),
	};

	return (
		<button ref={setNodeRef} style={style} {...listeners} {...attributes} {...rest}>
			{children}
		</button>
	);
};
