import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { State, Store } from '@sambego/storybook-state';
import { Textarea } from '../..';
import { FormControl } from '../../../Form-control';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Textarea',
	component: Textarea,
};

const store = new Store({
	value: '',
});

const textareaHandler = (e: any) => {
	store.set({ value: e.target.value });
};

storiesOf('Form/Textarea', module).add('Textarea status', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<>
						<h2>Default TextareaGroup</h2>
						<div style={{ display: 'inline-block', width: '400px', marginRight: '16px' }}>
							<FormControl caption={'Value:' + state.value} label="Default:">
								<Textarea
									resizable
									placeholder="Placeholder"
									value={state.value}
									onChange={textareaHandler}
								/>
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '400px', marginRight: '16px' }}>
							<FormControl caption={'Value:' + state.value} label="Error:" error>
								<Textarea
									resizable
									placeholder="Placeholder"
									value={state.value}
									onChange={textareaHandler}
								/>
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '400px', marginRight: '16px' }}>
							<FormControl caption={'Value:' + state.value} label="Disabled:" disabled>
								<Textarea
									resizable
									placeholder="Placeholder"
									value={state.value}
									onChange={textareaHandler}
								/>
							</FormControl>
						</div>
						<br />
						<hr />
						<br />
						<h2>Default TextareaGroup</h2>
						<div style={{ display: 'inline-block', width: '400px', marginRight: '16px' }}>
							<FormControl caption={'Value:' + state.value} label="Readony:">
								<Textarea
									resizable
									placeholder="Placeholder"
									readonly
									value={state.value}
									onChange={textareaHandler}
								/>
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '400px', marginRight: '16px' }}>
							<FormControl caption={'Value:' + state.value} label="Positive:">
								<Textarea
									resizable
									placeholder="Placeholder"
									positive
									value={state.value}
									onChange={textareaHandler}
								/>
							</FormControl>
						</div>
					</>
				);
			}}
		</State>
	</StyletronProvider>
));
