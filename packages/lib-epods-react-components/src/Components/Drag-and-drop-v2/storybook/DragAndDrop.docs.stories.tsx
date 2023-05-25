import React, { useState } from 'react';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Draggable, DraggableItem } from '../components/Draggable/Draggable';
import { DndContext, useSensor, MouseSensor, TouchSensor, KeyboardSensor, useSensors } from '@dnd-kit/core';
import { Coordinates } from '@dnd-kit/utilities';

export default {
	title: 'Experimental/DragAndDropV2',
	component: Draggable,
	argTypes: {
		'aria-label': { table: { disable: true } },
		'aria-describedby': { table: { disable: true } },
		'aria-labelledby': { table: { disable: true } },
		displayValueAtRangeIndex: { table: { disable: true } },
		formatDisplayValue: { table: { disable: true } },
		disabled: { table: { category: 'Theme and layout' } },
		...getStorybookFormTableConfig,
		...getStorybookBaseTableConfig,
	},
	parameters: {
		actions: {},
		docs: {
			source: {
				type: 'code',
			},
			description: {
				component: '',
			},
		},
	},
};

export const DragAndDropExample = ({
	activationConstraint = {
		distance: 5,
	},
	axis,
	handle,
	label = undefined,
	modifiers,
	style,
	buttonStyle,
}) => {
	const [{ x, y }, setCoordinates] = useState<Coordinates>({
		x: 0,
		y: 0,
	});
	const mouseSensor = useSensor(MouseSensor, {
		activationConstraint,
	});
	const touchSensor = useSensor(TouchSensor, {
		activationConstraint,
	});
	const keyboardSensor = useSensor(KeyboardSensor, {});
	const sensors = useSensors(mouseSensor, touchSensor, keyboardSensor);
	return (
		<DndContext
			sensors={sensors}
			onDragEnd={({ delta }) => {
				setCoordinates(({ x, y }) => {
					return {
						x: x + delta.x,
						y: y + delta.y,
					};
				});
			}}
			modifiers={modifiers}
		>
			<DraggableItem
				axis={axis}
				label={label}
				handle={handle}
				top={y}
				left={x}
				style={style}
				buttonStyle={buttonStyle}
				children={
					<>
						<p>Test :D</p>
					</>
				}
			/>
		</DndContext>
	);
};
