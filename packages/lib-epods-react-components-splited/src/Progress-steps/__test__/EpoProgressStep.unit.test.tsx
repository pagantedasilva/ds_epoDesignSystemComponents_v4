// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Button as EpoButton } from '../../button';
// import { ProgressSteps as EpoProgressSteps } from '../index';
// import { Step as EpoStep } from '../../step';
// import { NumberedStep as EpoNumberedStep } from '../../numbered-steps';

// const engine = new Styletron();

// describe('EpoToggle', () => {
// 	it('should render a numbered steps EpoProgressSteps and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoProgressSteps current={0}>
// 					<EpoNumberedStep title="Verify Address">
// 						<p>Address on file: 1455 Market Street</p>
// 						<EpoButton theme="large secondary" onClick={handleSelected}>
// 							Next
// 						</EpoButton>
// 					</EpoNumberedStep>
// 					<EpoNumberedStep title="Verify Payment">
// 						<p>Payment verified</p>
// 						<EpoButton theme="large secondary" onClick={handleSelected}>
// 							Previous
// 						</EpoButton>
// 						<EpoButton theme="large secondary" onClick={handleSelected}>
// 							Next
// 						</EpoButton>
// 					</EpoNumberedStep>
// 					<EpoNumberedStep title="Finish Payment">
// 						<p>Payment verified</p>
// 						<EpoButton theme="large secondary" onClick={handleSelected}>
// 							Previous
// 						</EpoButton>
// 						<EpoButton theme="normal tertiary" onClick={handleSelected}>
// 							Finish
// 						</EpoButton>
// 					</EpoNumberedStep>
// 				</EpoProgressSteps>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a step EpoProgressSteps and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper2 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoProgressSteps current={0}>
// 					<EpoStep title="Verify Address">
// 						<p>Address on file: 1455 Market Street</p>
// 						<EpoButton theme="large secondary" onClick={handleSelected}>
// 							Next
// 						</EpoButton>
// 					</EpoStep>
// 					<EpoStep title="Verify Payment">
// 						<p>Payment verified</p>
// 						<EpoButton theme="large secondary" onClick={handleSelected}>
// 							Previous
// 						</EpoButton>
// 						<EpoButton theme="large secondary" onClick={handleSelected}>
// 							Next
// 						</EpoButton>
// 					</EpoStep>
// 					<EpoStep title="Finish Payment">
// 						<p>Payment verified</p>
// 						<EpoButton theme="large secondary" onClick={handleSelected}>
// 							Previous
// 						</EpoButton>
// 						<EpoButton theme="normal tertiary" onClick={handleSelected}>
// 							Finish
// 						</EpoButton>
// 					</EpoStep>
// 				</EpoProgressSteps>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper2).toMatchSnapshot();
// 	});
// });

// describe('renders the numbered steps EpoProgressSteps', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoProgressSteps current={0}>
// 				<EpoNumberedStep title="Verify Address">
// 					<p>Address on file: 1455 Market Street</p>
// 					<EpoButton theme="large secondary" onClick={handleSelected}>
// 						Next
// 					</EpoButton>
// 				</EpoNumberedStep>
// 			</EpoProgressSteps>
// 		</StyletronProvider>,
// 	);

// 	it('should trigger current event', () => {
// 		wrapper.invoke('current')();
// 		expect(handleSelected).toHaveBeenCalled();
// 	});
// });

// describe('renders the EpoProgressSteps', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoProgressSteps current={0}>
// 				<EpoStep title="Verify Address">
// 					<p>Address on file: 1455 Market Street</p>
// 					<EpoButton theme="large secondary" onClick={handleSelected}>
// 						Next
// 					</EpoButton>
// 				</EpoStep>
// 			</EpoProgressSteps>
// 		</StyletronProvider>,
// 	);

// 	it('should trigger current event', () => {
// 		wrapper.invoke('current')();
// 		expect(handleSelected).toHaveBeenCalled();
// 	});
// });

// describe('renders the EpoProgressSteps', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoProgressSteps current={0}>
// 				<EpoNumberedStep title="Verify Address">
// 					<p>Address on file: 1455 Market Street</p>
// 					<EpoButton theme="large secondary" onClick={handleSelected}>
// 						Next
// 					</EpoButton>
// 				</EpoNumberedStep>
// 			</EpoProgressSteps>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoNumberedStep = () => wrapper.find(EpoNumberedStep);

// 	it('should set expected props on EpoNumberedStep', () => {
// 		const firstChild = wrapperEpoNumberedStep().first();
// 		expect(firstChild.props().title).toEqual('Verify Address');
// 	});
// });

// describe('renders the EpoProgressSteps', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoProgressSteps current={0}>
// 				<EpoStep title="Verify Address">
// 					<p>Address on file: 1455 Market Street</p>
// 					<EpoButton theme="large secondary" onClick={handleSelected}>
// 						Next
// 					</EpoButton>
// 				</EpoStep>
// 			</EpoProgressSteps>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoStep = () => wrapper.find(EpoStep);

// 	it('should set expected props on EpoNumberedStep', () => {
// 		const firstChild = wrapperEpoStep().first();
// 		expect(firstChild.props().title).toEqual('Verify Address');
// 	});
// });
