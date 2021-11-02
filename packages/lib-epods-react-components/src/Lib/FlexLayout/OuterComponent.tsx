import React from 'react';
import { nanoid } from 'nanoid';
import { Button } from '../../Components/Button';
import { DocInput as Input } from '../../Components/Input/storybook/InputDoc';
import { LayoutContainer } from './styles';
import useFlexLayout from './utils/hooks/useFlexLayout';

export const OuterComponent: React.FC = () => {
	const [value, setValue] = React.useState('');
	const { addTab, deleteTab } = useFlexLayout();

	return (
		<LayoutContainer>
			<Input
				placeholder="Enter an id tab"
				aria-label="Real label"
				value={value}
				onChange={event => setValue(event.currentTarget.value)}
				className="mb-m"
			/>
			<Button
				theme="primary"
				iconBefore="mode_edit"
				className="h-40 px-m mr-m border-0 rounded"
				onClick={() => {
					const id = nanoid();
					addTab({ component: 'widget', name: `${id}`, id, props: { name: `${id}` } });
				}}
			>
				Create tab
			</Button>
			<Button
				theme="primary"
				iconBefore="mode_edit"
				className="h-40 px-m border-0 rounded"
				onClick={() => {
					console.log('Clicked from outside');
					deleteTab(value);
				}}
			>
				Delete tab
			</Button>
		</LayoutContainer>
	);
};
