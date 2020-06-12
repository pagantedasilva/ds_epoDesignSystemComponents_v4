import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Upload, Icon } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { State, Store } from '@sambego/storybook-state';
import { useEffect } from 'react';
import { boolean, number } from '@storybook/addon-knobs';

export default {
	title: 'Upload',
	component: Upload,
};

const store = new Store({
	progressAmount: '',
});

const logCancel = () => console.log('CANCEL');
const logRetry = () => console.log('RETRY');

storiesOf('Upload', module)
	.addParameters({
		info: { disable: false, propTables: [Upload], inline: false },
	})
	.add('Upload base', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<Upload
							// errorMessage={'ERROR MSG'}
							allowed={boolean('allowed', true)}
							displayMode={number('mode', 0)}
							denied={<Icon icon="warning" />}
							onRetry={logRetry}
							onCancel={logCancel}
							disabled={boolean('disabled', false)}
							onDrop={(acceptedFiles: any, rejectedFiles: any) => {
								// handle file upload...
								console.log(acceptedFiles, rejectedFiles);
							}}
							// progressAmount is a number from 0 - 100 which indicates the percent of file transfer completed
							progressAmount={state.progressAmount}
							progressMessage={
								state.progressAmount ? `Uploading... ${state.progressAmount}% of 100%` : ''
							}
						/>
					);
				}}
			</State>
		</StyletronProvider>
	));
