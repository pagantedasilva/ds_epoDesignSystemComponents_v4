// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Toggle as EpoToggle } from '../index';

// const engine = new Styletron();

// describe('EpoToggle', () => {
// 	it('should render a EpoToggle unchecked and enabled and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoToggle literalType="yesno" checked={false} onChange={handleSelected}>
// 					Toggle Enabled
// 				</EpoToggle>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a EpoToggle checked and enabled and take a snapshot', () => {
// 		const handleSelected = jest.fn();

// 		const wrapper2 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoToggle literalType="onoff" checked={true} onChange={handleSelected}>
// 					Toggle Enabled
// 				</EpoToggle>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper2).toMatchSnapshot();
// 	});

// 	it('should render a EpoToggle checked and disabled and take a snapshot', () => {
// 		const wrapper3 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoToggle literalType="yesno" disabled checked={true}>
// 					Toggle Disabled
// 				</EpoToggle>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper3).toMatchSnapshot();
// 	});

// 	it('should render a EpoToggle unchecked and disabled and take a snapshot', () => {
// 		const wrapper4 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoToggle literalType="onoff" disabled checked={false}>
// 					Toggle Disabled
// 				</EpoToggle>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper4).toMatchSnapshot();
// 	});
// });

// describe('renders the child EpoLink', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoToggle literalType="yesno" checked={false} onChange={handleSelected}>
// 				Toggle Enabled
// 			</EpoToggle>
// 		</StyletronProvider>,
// 	);

// 	it('should trigger onChange event', () => {
// 		wrapper.invoke('onChange')();
// 		expect(handleSelected).toHaveBeenCalled();
// 	});

// 	it('should set disabled as expected', () => {
// 		expect(wrapper.props().disabled).not.toBeDefined();
// 		wrapper.setProps({ disabled: true });
// 		expect(wrapper.props().disabled).toBeTruthy;
// 	});

// 	it('shouldn´t trigger onChange event', () => {
// 		wrapper.invoke('onChange')();
// 		expect(jest.fn()).not.toHaveBeenCalled();
// 	});
// });

// describe('renders the EpoToggle', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoToggle literalType="yesno" checked={false} onChange={handleSelected}>
// 				Toggle Enabled
// 			</EpoToggle>
// 			<EpoToggle literalType="onoff" checked={true} onChange={handleSelected}>
// 				Toggle Enabled
// 			</EpoToggle>
// 			<EpoToggle literalType="yesno" disabled checked={true}>
// 				Toggle Disabled
// 			</EpoToggle>
// 			<EpoToggle literalType="onoff" disabled checked={false}>
// 				Toggle Disabled
// 			</EpoToggle>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoToggle = () => wrapper.find(EpoToggle);

// 	it('renders expected number of EpoToggle', () => {
// 		expect(wrapperEpoToggle()).toHaveLength(4);
// 	});

// 	it('should set expected props on first EpoToggle', () => {
// 		const firstChild = wrapperEpoToggle().first();
// 		expect(firstChild.props().literalType).toEqual('yesno');
// 		expect(firstChild.props().checked).toBeTruthy;
// 	});

// 	it('should set expected props on second EpoToggle', () => {
// 		const secondChild = wrapperEpoToggle().at(1);
// 		expect(secondChild.props().literalType).toEqual('onoff');
// 		expect(secondChild.props().checked).toBeFalsy;
// 	});

// 	it('should set expected props on third EpoToggle', () => {
// 		const thirdChild = wrapperEpoToggle().at(2);
// 		expect(thirdChild.props().literalType).toEqual('yesno');
// 		expect(thirdChild.props().checked).toBeTruthy;
// 	});

// 	it('should set expected props on fourth EpoToggle', () => {
// 		const fourthChild = wrapperEpoToggle().last();
// 		expect(fourthChild.props().literalType).toEqual('onoff');
// 		expect(fourthChild.props().checked).toBeFalsy;
// 	});
// });
