import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Icon } from '../../Icon';
import { Upload } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-upload-' });
import { State, Store } from '@sambego/storybook-state';
import { boolean, number } from '@storybook/addon-knobs';
import { DocUpload } from '../doc';

export default {
	title: 'Upload',
	component: Upload,
};

const store = new Store({
	progressAmount: '',
});

const logCancel = () => console.log('CANCEL');
const logRetry = () => console.log('RETRY');

storiesOf('Form/Upload', module)
	.addParameters({
		info: {
			disable: true,
			propTables: [DocUpload],
			inline: true,
			source: false,
			text: `
	export const Demo = () => {
		const [progressAmount, setProgressAmount] = useState();
	
		useEffect(() => {
			setProgressAmount('')
		}, []);

		return (
			<Upload
				onRetry={() => console.log('RETRY');}
				onCancel={() => console.log('CANCEL');}
				onDrop={(acceptedFiles: any, rejectedFiles: any) => {
					// handle file upload...
					console.log(acceptedFiles, rejectedFiles);
				}}
				// progressAmount is a number from 0 - 100 which indicates the percent of file transfer completed
				progressAmount={progressAmount}
				progressMessage={
					state.progressAmount ? \`Uploading... \${progressAmount}% of 100%\` : ''
				}
			/>
		);
	};`,
		},
	})
	.add('Spacing|Upload spacing', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<Upload
							spacing="ml-xl"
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
