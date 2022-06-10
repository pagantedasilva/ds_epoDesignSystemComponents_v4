import React from 'react';
import { Accordion } from '@epo/epods-react-components/lib/Components/Accordion';
import { Panel, StatefulPanel } from '@epo/epods-react-components/lib/Components/Panel';
import { Button } from '@epo/epods-react-components/lib/Components/Button';
import { Textarea } from '@epo/epods-react-components/lib/Components/Textarea';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { FormControl } from '@epo/epods-react-components/lib/Components/Form-control';

export default {
	title: 'Experimental/Accordion',
	component: Accordion,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {},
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
export const Base = ({ children = 50, ...args }: any) => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
			<Accordion onChange={({ expanded }: any) => console.log(expanded)}>
				<Panel accordionList title="Panel 1">
					Content 1
				</Panel>
				<Panel accordionList title="Panel 2">
					Content 2
				</Panel>
				<Panel accordionList title="Panel 3">
					Content 3
				</Panel>
			</Accordion>
		</div>
	);
};
export const Multiple = ({ children = 50, ...args }: any) => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
			<Accordion onChange={({ expanded }: any) => console.log(expanded)} accordion={false}>
				<StatefulPanel accordionList title="Panel 1">
					Content 1
				</StatefulPanel>
				<StatefulPanel accordionList title="Panel 2" expanded>
					Content 2
				</StatefulPanel>
				<StatefulPanel accordionList title="Panel 3">
					Content 3
				</StatefulPanel>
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
