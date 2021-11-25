import React from 'react';
import { Stepper } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Navigation/Stepper',
	component: Stepper,
	argTypes: {
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {},
			description: {
				component: '',
			},
		},
	},
};

export const Dot = () => {
	const [activeIndex] = React.useState(1);
	const items = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Payment' }, { label: 'Confirmation' }];

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			<Stepper model={items} activeIndex={activeIndex} variant="dot" />
		</div>
	);
};

export const CircleWithNumber = () => {
	const [activeIndex] = React.useState(2);
	const items = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Payment' }, { label: 'Confirmation' }];

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			<Stepper model={items} activeIndex={activeIndex} variant="circle-number" />
		</div>
	);
};

export const SquareWithNumber = () => {
	const [activeIndex] = React.useState(0);
	const items = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Payment' }, { label: 'Confirmation' }];

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			<Stepper model={items} activeIndex={activeIndex} variant="square-number" />
		</div>
	);
};

export const SquareWithIcon = () => {
	const [activeIndex] = React.useState(0);
	const items = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Payment' }, { label: 'Confirmation' }];

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			<Stepper model={items} activeIndex={activeIndex} variant="square-icon" />
		</div>
	);
};

export const SquareWithCenteredIcon = () => {
	const [activeIndex] = React.useState(0);
	const items = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Payment' }, { label: 'Confirmation' }];

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			<Stepper model={items} activeIndex={activeIndex} variant="square-icon-center" />
		</div>
	);
};

export const InteractiveDot = () => {
	const [activeIndex, setActiveIndex] = React.useState(2);
	const interactiveItems = [
		{
			label: 'Personal',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Seat',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Payment',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Confirmation',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
	];

	return (
		<Stepper
			model={interactiveItems}
			activeIndex={activeIndex}
			onSelect={e => setActiveIndex(e.index)}
			readOnly={false}
			variant="dot"
		/>
	);
};

export const InteractiveCircleWithNumber = () => {
	const [activeIndex, setActiveIndex] = React.useState(2);
	const interactiveItems = [
		{
			label: 'Personal',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Seat',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Payment',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Confirmation',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
	];

	return (
		<Stepper
			model={interactiveItems}
			activeIndex={activeIndex}
			onSelect={e => setActiveIndex(e.index)}
			readOnly={false}
			variant="circle-number"
		/>
	);
};

export const InteractiveSquareWithNumber = () => {
	const [activeIndex, setActiveIndex] = React.useState(2);
	const interactiveItems = [
		{
			label: 'Personal',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Seat',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Payment',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Confirmation',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
	];

	return (
		<Stepper
			model={interactiveItems}
			activeIndex={activeIndex}
			onSelect={e => setActiveIndex(e.index)}
			readOnly={false}
			variant="square-number"
		/>
	);
};

export const InteractiveSquareWithIcon = () => {
	const [activeIndex, setActiveIndex] = React.useState(2);
	const interactiveItems = [
		{
			label: 'Personal',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Seat',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Payment',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Confirmation',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
	];

	return (
		<Stepper
			model={interactiveItems}
			activeIndex={activeIndex}
			onSelect={e => setActiveIndex(e.index)}
			readOnly={false}
			variant="square-icon"
		/>
	);
};

export const InteractiveSquareWithCenteredIcon = () => {
	const [activeIndex, setActiveIndex] = React.useState(2);
	const interactiveItems = [
		{
			label: 'Personal',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Seat',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Payment',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
		{
			label: 'Confirmation',
			command: event => {
				alert(`The current step is ${event.item.label}`);
			},
		},
	];

	return (
		<Stepper
			model={interactiveItems}
			activeIndex={activeIndex}
			onSelect={e => setActiveIndex(e.index)}
			readOnly={false}
			variant="square-icon-center"
		/>
	);
};
