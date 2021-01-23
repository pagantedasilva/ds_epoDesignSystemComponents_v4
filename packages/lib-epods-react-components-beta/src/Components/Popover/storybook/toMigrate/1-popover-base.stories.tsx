import React, { ReactNode, useEffect, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Button } from '../../../Button';
import { PLACEMENT } from 'baseui/popover';
import { nestedItem } from '../../styles';
import { NestedList } from '../../../List-nested';
import { Item } from '../../../Item';
import { List } from '../../../List';
import { Icon } from '../../../Icon';
import { Slider } from '../../../Slider';
import { Popover } from '../../../Popover';

export default {
	title: 'Popover',
	component: Popover,
};

const SSR = (
	<span style={nestedItem}>
		Rendered <Icon icon="navigate_next" />
	</span>
);

const SERVER = (
	<span style={nestedItem}>
		Server <Icon icon="navigate_next" />
	</span>
);

const FILE = [{ label: SERVER }, { label: 'Item 002' }, { label: SSR }];

const SERVER_SUB_MENU = [
	{ label: 'DKR130' },
	{ label: 'GKE135' },
	{ label: 'FPF009' },
	{ label: 'GKP399' },
	{ label: 'GPO123' },
	{ label: 'KKC453' },
	{ label: 'ZPS118' },
];

const PopoverDemo = (props: any) => {
	const [isOpen, setOpen] = useState(false);
	const [valueSlider, setValueSlider] = useState([30]);

	const handleClick = (item: any) => {
		alert(item.item.label);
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
				placement={PLACEMENT.left}
				returnFocus
				content={() => (
					<NestedList>
						<List
							items={FILE}
							renderAll
							onItemSelect={(itemSelect: any) => handleClick(itemSelect)}
							overrides={{
								List: { style: { width: '350px', overflow: 'auto' } },
								Option: {
									props: {
										getChildMenu: (item: { label: ReactNode }) => {
											if (item.label === SERVER) {
												return (
													<List
														onItemSelect={(itemSelect: any) => handleClick(itemSelect)}
														items={SERVER_SUB_MENU}
														overrides={{
															List: { style: { width: '200px' } },
														}}
													/>
												);
											}
											if (item.label === SSR) {
												return (
													<List
														overrides={{
															List: { style: { width: '200px' } },
														}}
														items={[
															{
																label: (
																	<Slider
																		min={0}
																		max={100}
																		value={valueSlider}
																		onChange={({ value }) =>
																			value && setValueSlider(value)
																		}
																	/>
																),
															},
														]}
													/>
												);
											}
											return undefined;
										},
									},
								},
							}}
						/>
					</NestedList>
				)}
			>
				<span>
					<Button theme="primary" onClick={(event: any) => onclickButton(event)}>
						Click me
					</Button>
				</span>
			</Popover>
			<p>
				<b>Slider value: </b>
				{valueSlider}
			</p>
		</>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [Popover], inline: false },
	})
	.add('Popover base', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
