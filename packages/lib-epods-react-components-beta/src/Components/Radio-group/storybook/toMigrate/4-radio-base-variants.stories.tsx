import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { RadioGroup } from '../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { State, Store } from '@sambego/storybook-state';
import { Radio } from '../../../Radio';
import { FormControl } from '../../../Form-control';
import { engine } from '../../../../../.storybook/StyletronEngine';

export const RadioBaseVariantStory = {
	title: 'Radio',
	component: RadioGroup,
};

const store = new Store({
	active: false,
	text: 'text',
	value: '',
});

const radioHandler = (e: any) => {
	store.set({ value: e.target.value });
};

storiesOf('Form/Radio', module).add('RadioGroup variants', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Default:">
								<RadioGroup name="option" value={state.value} onChange={radioHandler}>
									<Radio value="1" description="Description">
										Radio label 001
									</Radio>
									<Radio value="2" description="Description">
										Radio label 002 with a not so quite long text, keep going
									</Radio>
									<Radio
										value="3"
										description="Description with a not so quite long text, keep going"
									>
										Radio label 003
									</Radio>
									<Radio value="4">Radio label 004</Radio>
									<Radio value="5">Radio label 005</Radio>
									<Radio value="6">Radio label 006</Radio>
								</RadioGroup>
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Error:">
								<RadioGroup name="option2" value={state.value} onChange={radioHandler} error>
									<Radio value="1" description="Description">
										Radio label 001
									</Radio>
									<Radio value="2" description="Description">
										Radio label 002 with a not so quite long text, keep going
									</Radio>
									<Radio
										value="3"
										description="Description with a not so quite long text, keep going"
									>
										Radio label 003
									</Radio>
									<Radio value="4">Radio label 004</Radio>
									<Radio value="5">Radio label 005</Radio>
									<Radio value="6">Radio label 006</Radio>
								</RadioGroup>
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Disabled:">
								<RadioGroup name="option3" value={state.value} onChange={radioHandler} disabled>
									<Radio value="1" description="Description">
										Radio label 001
									</Radio>
									<Radio value="2" description="Description">
										Radio label 002 with a not so quite long text, keep going
									</Radio>
									<Radio
										value="3"
										description="Description with a not so quite long text, keep going"
									>
										Radio label 003
									</Radio>
									<Radio value="4">Radio label 004</Radio>
									<Radio value="5">Radio label 005</Radio>
									<Radio value="6">Radio label 006</Radio>
								</RadioGroup>
							</FormControl>
						</div>
					</>
				);
			}}
		</State>
	</StyletronProvider>
));
