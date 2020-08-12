import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { DecoupledPanel as EpoDecoupledPanel, Button } from '../../..';
import { withKnobs } from '@storybook/addon-knobs';
import { Client as Styletron } from 'styletron-engine-atomic';
import DocPanel from '../doc';
import { Demo } from './story-components';
export const engine = new Styletron({ prefix: 'epo-dp-panel-' });

export default {
	title: 'Dropdown Panel',
	decorators: [withKnobs],
};

storiesOf('Dropdown Panel', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocPanel],
			//components: { textarea: EpoDecoupledPanel },
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			const [expanded, setExpanded] = useState(false);
		
			useEffect(() => {
			}, []);

			const handleClick = (e: Event) => {
				setExpanded(!expanded);
			}
		
			return (
				<div>
					<Button onclick={(e: Event) => handleClick(e)}>Trigger element</Button>
					<div style={{ width: '400px', marginTop: '25px' }}>
						<DropdownPanel expanded={expanded}>Panel content</DropdownPanel>
					</div>
				</div>
			);
		}`,
		},
	})
	.add('Dropdown Panel base', () => (
		<StyletronProvider value={engine}>
			<Demo></Demo>
		</StyletronProvider>
	));
