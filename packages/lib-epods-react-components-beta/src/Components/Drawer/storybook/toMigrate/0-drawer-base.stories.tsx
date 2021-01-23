import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { DemoDrawer } from './story-components';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Drawer',
};

// let expanded = false;
storiesOf('Overlays/Drawer', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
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
	.add('Drawer', () => (
		<StyletronProvider value={engine}>
			<DemoDrawer />
		</StyletronProvider>
	));
