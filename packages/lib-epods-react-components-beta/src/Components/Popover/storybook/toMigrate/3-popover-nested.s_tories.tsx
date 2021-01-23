import React, { ReactNode, useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Popover } from '../../';
import { List } from '../../../List';
import { Slider } from '../../../Slider';
import { Button } from '../../../Button';
import { Icon } from '../../../Icon';
import { PLACEMENT } from 'baseui/popover';
import { NestedList } from '../../../List-nested';
import { nestedItem } from '../../styles';

export default {
	title: 'Popover',
	component: Popover,
};

const PopoverDemo = () => {
	const [valueSlider, setValueSlider] = useState([30]);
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
	const FILE = [{ label: SERVER }, { label: 'Side' }, { label: SSR }];
	return (
		<Popover
			isOpen={true}
			dismissOnEsc={true}
			dismissOnClickOutside={true}
			placement={PLACEMENT.left}
			returnFocus
			// eslint-disable-next-line jsx-a11y/no-autofocus
			autoFocus
			content={() => (
				<NestedList>
					<List
						items={FILE}
						renderAll
						onItemSelect={(item: any) => alert(item)}
						overrides={{
							List: { style: { width: '350px', overflow: 'auto' } },
							Option: {
								props: {
									getChildMenu: (item: { label: ReactNode }) => {
										if (item.label === SSR) {
											return (
												<List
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
														{ label: 'Item Two' },
														{ label: 'Item Three' },
														{ label: 'Item Four' },
													]}
												/>
											);
										}
										if (item.label === SERVER) {
											return (
												<List
													items={[
														{
															label: (
																<div style={{ minWidth: '250px ' }}>
																	<Slider
																		min={0}
																		max={100}
																		value={valueSlider}
																		onChange={({ value }) =>
																			value && setValueSlider(value)
																		}
																	/>
																</div>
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
			<Button theme="primary">Click me</Button>
		</Popover>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [Popover], inline: false },
	})
	.add('Popover nested components', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
