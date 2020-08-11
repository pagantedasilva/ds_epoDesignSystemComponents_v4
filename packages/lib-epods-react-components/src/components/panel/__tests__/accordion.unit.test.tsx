import * as React from 'react';
// TODO: all tests are commented, need to re-enable once we start working with the component and re-do the tests

// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Accordion as EpoAccordion, Panel as EpoPanel, DecoupledPanel as EpoDecoupledPanel } from '../index';
// import { Button as EpoButton } from '../../button';
// import { Icon as EpoIcon } from '../../icon';

// const engine = new Styletron();

// describe('EpoTooltip', () => {
// 	it('should render a EpoAccordion and take a snapshot', () => {
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoAccordion>
// 					<div title="title">Content</div>
// 					<div title="title2">Content2</div>
// 				</EpoAccordion>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a multiple EpoAccordion and take a snapshot', () => {
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoAccordion multiple>
// 					<div title="title">Content</div>
// 					<div title="title2">Content2</div>
// 				</EpoAccordion>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a expanded EpoAccordion and take a snapshot', () => {
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoPanel expanded title="title">
// 					Content
// 				</EpoPanel>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a action from button EpoAccordion and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoButton onClick={handleSelected}>
// 					<EpoIcon icon="warning" />
// 				</EpoButton>
// 				<EpoDecoupledPanel expanded={true} title="title">
// 					Content
// 				</EpoDecoupledPanel>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});
// });

// describe('renders the EpoAccordion', () => {
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoAccordion>
// 				<div title="title">Content</div>
// 				<div title="title2">Content2</div>
// 			</EpoAccordion>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoAccordion = () => wrapper.find(EpoAccordion);
// 	const firstChild = wrapperEpoAccordion().first();

// 	it('should set expected props on EpoPanel', () => {
// 		expect(firstChild.props().multiple).toBeFalsy;
// 	});

// 	it('should set expected props on EpoPanel', () => {
// 		expect(wrapper.props().multiple).not.toBeDefined();
// 		wrapper.setProps({ multiple: true });
// 		expect(firstChild.props().multiple).toBeTruthy;
// 	});
// });

// describe('renders the EpoPanel', () => {
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoPanel expanded title="title">
// 				Content
// 			</EpoPanel>
// 			<EpoPanel title="title2">Content2</EpoPanel>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoPanel = () => wrapper.find(EpoPanel);

// 	it('renders expected number of EpoPanel', () => {
// 		expect(wrapperEpoPanel()).toHaveLength(2);
// 	});

// 	it('should set expected props on first EpoPanel', () => {
// 		const firstChild = wrapperEpoPanel().first();
// 		expect(firstChild.props().expanded).toBeTruthy;
// 		expect(firstChild.props().title).toEqual('title');
// 	});

// 	it('should set expected props on second EpoPanel', () => {
// 		const lastChild = wrapperEpoPanel().last();
// 		expect(lastChild.props().expanded).toBeFalsy;
// 		expect(lastChild.props().title).toEqual('title2');
// 	});
// });
