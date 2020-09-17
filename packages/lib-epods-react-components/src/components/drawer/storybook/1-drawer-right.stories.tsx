import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from './DrawerExample';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocDrawer } from '../doc';
import { DemoDrawer } from './story-components';
export const engine = new Styletron({ prefix: 'epo-drawer-' });

export default {
	title: 'Drawer',
};

// let expanded = false;
storiesOf('Overlays/Drawer', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocDrawer],
			inline: true,
			source: false,
			text: `
		export const DemoDrawer = () => {
			const [isOpen, setIsOpen] = useState(false);
		
			return (
				<>
					<Button onClick={() => setIsOpen(true)} />		
					<Drawer
						position={'right'}
						title={'Drawer'}
						isOpen={isOpen}
						onClose={() => {setIsOpen(false)}}
					>
						<p> Content </p>
					</Drawer>
				</>
			);
		};`,
		},
	})
	.add('Drawer info', () => (
		<StyletronProvider value={engine}>
			<DemoDrawer />
		</StyletronProvider>
	));
