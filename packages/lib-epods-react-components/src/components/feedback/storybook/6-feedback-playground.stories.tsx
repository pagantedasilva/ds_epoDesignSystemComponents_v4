import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../..';
import { select, object, boolean, number } from '@storybook/addon-knobs';

import { engine } from './1-feedback-base.stories';
import { DocFeedback } from '../doc';

export default {
	title: 'Feedback',
};

storiesOf('Playground|Overlays/Feedback', module)
	.addParameters({
		info: { disable: false, propTables: [DocFeedback], inline: true },
	})
	.add('Feedback playground', () => (
		<StyletronProvider value={engine}>
			{/* {renderFeedbacks} */}
			<EpoFeedback
				text={'Feedback'}
				kind={select(
					'kind',
					{
						info: 'info',
						error: 'negative',
						warning: 'warning',
						success: 'positive',
					},
					'info',
				)}
				link={object('link', { text: `This is a link`, url: 'https://en.wikipedia.org/wiki/Hyperlink' })}
				autohide={boolean('autohide', false)}
			/>
		</StyletronProvider>
	));
