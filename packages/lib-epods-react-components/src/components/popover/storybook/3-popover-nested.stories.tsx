import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-popover-info.stories';
import { Popover, EpoList, Slider, Button } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
import { PLACEMENT } from 'baseui/popover';

export default {
	title: 'Popover',
	component: Popover,
};

export const engine2 = new Styletron({ prefix: 'epo-popover33-' });
const SSR = 'Rendered ->';
const SERVER = 'Server ->';
const FILE = [{ label: SERVER }, { label: 'Side' }, { label: 'Up' }, { label: SSR }];

const PopoverDemo = () => {
	const [valueSlider, setValueSlider] = useState([30]);

	return (
		<Popover
			placement={PLACEMENT.left}
			returnFocus
			// eslint-disable-next-line jsx-a11y/no-autofocus
			autoFocus
			content={() => (
				<EpoList
					items={FILE}
					renderAll
					onItemSelect={(item: any) => alert(item)}
					overrides={{
						List: { style: { width: '350px', overflow: 'auto' } },
						Option: {
							props: {
								getChildMenu: (item: { label: string }) => {
									if (item.label === SSR) {
										return (
											<div style={{ width: '200px' }}>
												<Slider
													min={0}
													max={100}
													value={valueSlider}
													onChange={({ value }) => value && setValueSlider(value)}
												/>
											</div>
										);
									}
									if (item.label === SERVER) {
										return (
											<div style={{ width: '200px' }}>
												<Slider
													min={0}
													max={100}
													value={valueSlider}
													onChange={({ value }) => value && setValueSlider(value)}
												/>
											</div>
										);
									}
									return undefined;
								},
							},
						},
					}}
				/>
			)}
		>
			<Button theme="primary">Click me</Button>
		</Popover>
	);
};

storiesOf('Experimental/Popover/Examples', module)
	.addParameters({
		info: { disable: false, propTables: [Popover], inline: false },
	})
	.add('Popover nested components', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
