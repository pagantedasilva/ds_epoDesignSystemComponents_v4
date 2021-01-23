import React, { ReactNode, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Popover } from '../../';
import { Input } from '../../../Input';
import { Button } from '../../../Button';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Popover',
	component: Popover,
};

const PopoverDemo = (props: any) => {
	const [isOpen, setOpen] = useState(false);
	const [valueSlider, setValueSlider] = useState([30]);

	const handleClick = (_e: any) => {
		setOpen(false);
	};

	const onclickButton = (event: any) => {
		event.preventDefault();
		setOpen(true);
	};

	useEffect(() => {
		setOpen(props.isOpen);
	}, [props.isOpen]);

	return (
		<>
			<Popover
				isOpen={isOpen}
				onClickOutside={() => setOpen(false)}
				onEsc={() => setOpen(false)}
				placement={"left"}
				returnFocus
				content={() => (
					<div style={{ padding: '8px' }}>
						<p>Hello, there!</p>
						<Input placeholder="Focusable Element" /> <br />
						<Button onClick={(e: any) => handleClick(e)}>Dismiss</Button>
					</div>
				)}
			>
				<span>
					<Button theme="primary" onClick={(event: any) => onclickButton(event)}>
						Click me
					</Button>
				</span>
			</Popover>
		</>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [Popover], inline: false },
	})
	.add('Popover basic', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
