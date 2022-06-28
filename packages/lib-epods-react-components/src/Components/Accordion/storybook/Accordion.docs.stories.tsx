import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Accordion } from '..';
import { Panel, StatefulPanel } from '../../Panel';
import { Button } from '../../Button';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Panel as ViewPanel } from 'baseui/accordion';

export default {
	title: 'Experimental/Accordion',
	component: Accordion,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {
		accordion: { table: { category: 'Layout' }, control: { type: 'boolean' } },
	},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the badge definition
			},
			description: {
				component: '',
			},
		},
	},
};
export const Base = ({ ...args }: any) => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<Accordion onChange={({ expanded }: any) => console.log(expanded)} accordion={true} {...args}>
				<Panel title="Panel 1">
					Content 1
				</Panel>
				<Panel title="Panel 2">
					Content 2
				</Panel>
				<Panel title="Panel 3">
					Content 3
				</Panel>
			</Accordion>
		</div>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = React.useState('');
	const [css, theme] = useStyletron();

	const f = function (k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<Accordion
				onChange={({ expanded }: any) => console.log(expanded)}
				accordion={false}
				ref={myRef}
				overrides={{
					Root: {
						style: {
							backgroundColor: 'lightgray',
							padding: '32px',
						},
					},
				}}
			>
				<StatefulPanel accordionList title="Panel 1">
					Content 1
				</StatefulPanel>
				<StatefulPanel accordionList title="Panel 2">
					Content 2
				</StatefulPanel>
			</Accordion>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n\n' + JSON.stringify(myRef, f, 4));
						console.log(myRef);
					}}
				>
					Press to get the REF
				</Button>
				<FormControl label="Ref result">
					<Textarea id="ref" value={value} className={`mb-l ${css({ minHeight: '200px' })}`}></Textarea>
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
						className={css({ minHeight: '300px' })}
						value={JSON.stringify(
							{
								Root: {
									style: {
										backgroundColor: 'lightgray',
										padding: '32px',
									},
								},
							},
							null,
							4,
						)}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
