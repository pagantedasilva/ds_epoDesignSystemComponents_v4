import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Icon } from '../../Icon';
import { RadioGroup } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-radio-info.stories';
import { State, Store } from '@sambego/storybook-state';
import { boolean, number } from '@storybook/addon-knobs';
import { Radio } from '../../Radio';
import { FormControl } from '../../Form-control';

export default {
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
						<h3>Default ButtonGroup</h3>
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
						<br />
						<br />
						<br />
						<h3>Horizontal ButtonGroup</h3>
						<div style={{ display: 'inline-block' }}>
							<FormControl label="Default:">
								<RadioGroup
									name="option"
									value={state.value}
									onChange={radioHandler}
									align={'horizontal'}
								>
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
						<br />
						<br />
						<div style={{ display: 'inline-block' }}>
							<FormControl label="Error:">
								<RadioGroup
									name="option2"
									value={state.value}
									onChange={radioHandler}
									align={'horizontal'}
									error
								>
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
						<br />
						<br />
						<div style={{ display: 'inline-block' }}>
							<FormControl label="Disabled:">
								<RadioGroup
									name="option3"
									value={state.value}
									onChange={radioHandler}
									align={'horizontal'}
									disabled
								>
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
