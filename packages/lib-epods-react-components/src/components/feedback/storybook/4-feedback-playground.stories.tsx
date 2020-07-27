import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../..';
import { select, object, boolean, number } from '@storybook/addon-knobs';

import { engine } from './1-feedback-base.stories';

export default {
	title: 'Feedback',
};

storiesOf('Feedback', module)
	.addParameters({
		info: { disable: false, propTables: [EpoFeedback], inline: true },
	})
	.add('Feedback Playground', () => (
		<StyletronProvider value={engine}>
			{/* {renderFeedbacks} */}
			<EpoFeedback
				text={'Feedback'}
				kind={select(
					'kind',
					{
						info: 'info',
						error: 'error',
						warning: 'warning',
						success: 'success',
					},
					'info',
				)}
				link={object('link', { text: `This is a link`, url: 'https://en.wikipedia.org/wiki/Hyperlink' })}
				duration={10000}
				allowed={boolean('allowed', true)}
				displayMode={number('displayMode', 0)}
			/>
		</StyletronProvider>
	));
