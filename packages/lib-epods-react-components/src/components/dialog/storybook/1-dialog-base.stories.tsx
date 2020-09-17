import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dialog as EpoDialog } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DemoDialog } from './story-components';
import { DocDialog } from '../doc';
export const engine = new Styletron({ prefix: 'epo-dialog-' });

export default {
	title: 'Dialog',
};

storiesOf('Overlays/Dialog', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocDialog],
			inline: true,
			source: false,
			text: `
		export const DemoDialog = () => {
			const [isOpen, setIsOpen] = useState(false);  
		
			return (
				<>
					<Button onClick={() => setIsOpen(true)} />
					<Dialog 
						isOpen={isOpen} 
						header="Dialog Header"
						onClose={() => setIsOpen(false)}
					>
						<p>
							In the above code sample, clicking the button invokes a handler function that is passed into the
							child Color Form component via props from the parent Color component.
						</p>
					</Dialog>
				</>
			);
		};`,
		},
	})
	.add('Dialog info', () => (
		<StyletronProvider value={engine}>
			<DemoDialog />
		</StyletronProvider>
	));
