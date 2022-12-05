import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { StatelessAccordion } from 'baseui/accordion';
import { Panel, StatefulPanel } from '../../Panel';
import { Button } from '../../Button';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Panel as ViewPanel } from 'baseui/accordion';

export default {
	title: 'Experimental/Accordion/Stateless',
	component: StatelessAccordion,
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
export const Stateless = ({ accordion, onChange, ...args }: any) => {
	const [_expanded, setExpanded] = React.useState<React.Key[]>([
		'P1',
		'P2',
	  ]);
	  
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<StatelessAccordion
				expanded={_expanded}
				onChange={({key, expanded}) => {
					if (expanded.length == 0) {
						let _exp = _expanded
						const index = _exp.indexOf(key);
						if (index > -1) { // only splice array when item is found
							_exp.splice(index, 1); // 2nd parameter means remove one item only
						}
						console.log(_exp, expanded);
						setExpanded(_exp);
					} else {
						console.log([..._expanded, ...expanded], expanded);
						setExpanded([..._expanded, ...expanded]);
					}
				}}
				>
				<Panel key="P1" title="Panel 1">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit.
				</Panel>
				<Panel key="P2" title="Panel 2">
					Quisque luctus eu sem et pharetra.
				</Panel>
				<Panel key="P3" title="Panel 3">
					Proin egestas dui sed semper iaculis.
				</Panel>
				</StatelessAccordion>
		</div>
	);
};
