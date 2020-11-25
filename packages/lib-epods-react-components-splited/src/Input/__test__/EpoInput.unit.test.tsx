// /* eslint-disable jest/no-commented-out-tests */
// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';
// import { SIZE } from 'baseui/input';

// import { Input as EpoInput } from '../index';

// const engine = new Styletron();

// describe('EpoInput', () => {
// 	it('should render a EpoInput and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoInput name="inputA" value={'sd'} onChange={handleSelected} />
// 				<EpoInput name="inputB" placeholder="Placeholder" />
// 				<EpoInput name="inputC" value="value" />
// 				<EpoInput name="inputD" placeholder="EpoInput in an error state" error errorMessage="Error message" />
// 				<EpoInput name="inputE" placeholder="EpoInput in an positive state" positive />
// 				<EpoInput name="inputF" placeholder="Disabled EpoInput" disabled />
// 				<EpoInput name="inputG" size={SIZE.compact} placeholder="compact" />
// 				<EpoInput name="inputH" placeholder="default" />
// 				<EpoInput name="inputI" size={SIZE.large} placeholder="large" />
// 				<EpoInput name="inputJ" placeholder="labeled" label="Labeled input:" />
// 				<EpoInput name="inputK" placeholder="caption" caption="Some help text." />
// 				<EpoInput name="inputL" placeholder="both" label="Labeled input:" caption="Some help text." />
// 				<EpoInput name="inputM" placeholder="before" iconBefore="warning" />
// 				<EpoInput name="inputN" placeholder="after" iconAfter="warning" />
// 				<EpoInput name="inputO" placeholder="required" required label="Labeled input:" />
// 				<EpoInput name="inputP" placeholder="clearable" clearable />
// 				<EpoInput name="inputQ" type="password" label="Password" />
// 				<EpoInput name="inputR" type="color" label="color" />
// 				<EpoInput name="inputS" type="date" label="date" />
// 				<EpoInput name="inputT" type="email" label="email" />
// 				<EpoInput name="inputU" type="file" label="file" />
// 				<EpoInput name="inputV" type="number" label="number" />
// 				<EpoInput name="inputW" type="tel" label="tel" />
// 				<EpoInput name="inputX" type="time" label="time" />
// 				<EpoInput name="inputY" type="url" label="url" />
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});
// });

// describe('renders the EpoInput', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoInput name="inputA" value={'sd'} onChange={handleSelected} />
// 		</StyletronProvider>,
// 	);

// 	it('should trigger onChange event', () => {
// 		wrapper.invoke('onChange')();
// 		// eslint-disable-next-line jest/no-alias-methods
// 		expect(handleSelected).toBeCalled();
// 	});

// 	it('should set disabled as expected', () => {
// 		expect(wrapper.props().disabled).not.toBeDefined();
// 		wrapper.setProps({ disabled: true });
// 		// eslint-disable-next-line jest/valid-expect
// 		expect(wrapper.props().disabled).toBeTruthy;
// 	});

// 	it('shouldn´t trigger onChange event', () => {
// 		wrapper.invoke('onChange')();
// 		// eslint-disable-next-line jest/no-alias-methods
// 		expect(jest.fn()).not.toBeCalled();
// 	});
// });

// // eslint-disable-next-line jest/no-identical-title
// describe('renders the EpoInput', () => {
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoInput name="inputB" placeholder="Placeholder" />
// 			<EpoInput name="inputC" value="value" />
// 			<EpoInput name="inputD" placeholder="EpoInput in an error state" error errorMessage="Error message" />
// 			<EpoInput name="inputE" placeholder="EpoInput in an positive state" positive />
// 			<EpoInput name="inputF" placeholder="Disabled EpoInput" disabled />
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoInput = () => wrapper.find(EpoInput);

// 	it('renders expected number of EpoInput', () => {
// 		expect(wrapperEpoInput()).toHaveLength(5);
// 	});

// 	// it('should set expected props on first EpoInput', () => {
// 	// 	const firstChild = wrapperEpoInput().first();
// 	// 	expect(firstChild.props().name).toEqual('inputB');
// 	// 	expect(firstChild.props().placeholder).toEqual('Placeholder');
// 	// });

// 	// it('should set expected props on second EpoInput', () => {
// 	// 	const secondChild = wrapperEpoInput().at(1);
// 	// 	expect(secondChild.props().name).toEqual('inputC');
// 	// 	expect(secondChild.props().value).toEqual('value');
// 	// });

// 	// it('should set expected props on third EpoInput', () => {
// 	// 	const thirdChild = wrapperEpoInput().at(2);
// 	// 	expect(thirdChild.props().name).toEqual('inputD');
// 	// 	expect(thirdChild.props().placeholder).toEqual('EpoInput in an error state');
// 	// 	expect(thirdChild.props().error).toBeTruthy;
// 	// 	expect(thirdChild.props().errorMessage).toEqual('Error message');
// 	// });

// 	// it('should set expected props on fourth EpoInput', () => {
// 	// 	const fourthChild = wrapperEpoInput().at(3);
// 	// 	expect(fourthChild.props().name).toEqual('inputE');
// 	// 	expect(fourthChild.props().placeholder).toEqual('EpoInput in an positive state');
// 	// 	expect(fourthChild.props().positive).toBeTruthy;
// 	// });

// 	// it('should set expected props on fifth EpoInput', () => {
// 	// 	const fifthChild = wrapperEpoInput().last();
// 	// 	expect(fifthChild.props().name).toEqual('inputF');
// 	// 	expect(fifthChild.props().placeholder).toEqual('Disabled EpoInput');
// 	// 	expect(fifthChild.props().disabled).toBeTruthy;
// 	// });
// });

// // eslint-disable-next-line jest/no-identical-title
// describe('renders the EpoInput', () => {
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoInput name="inputQ" type="password" label="Password" />
// 			<EpoInput name="inputR" type="color" label="color" />
// 			<EpoInput name="inputS" type="date" label="date" />
// 			<EpoInput name="inputT" type="email" label="email" />
// 			<EpoInput name="inputU" type="file" label="file" />
// 			<EpoInput name="inputV" type="number" label="number" />
// 			<EpoInput name="inputW" type="tel" label="tel" />
// 			<EpoInput name="inputX" type="time" label="time" />
// 			<EpoInput name="inputY" type="url" label="url" />
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoInput = () => wrapper.find(EpoInput);

// 	it('renders expected number of EpoInput', () => {
// 		expect(wrapperEpoInput()).toHaveLength(9);
// 	});

// 	// it('should set expected props on first EpoInput', () => {
// 	// 	const firstChild = wrapperEpoInput().first();
// 	// 	expect(firstChild.props().name).toEqual('inputQ');
// 	// 	expect(firstChild.props().type).toEqual('password');
// 	// 	expect(firstChild.props().label).toEqual('Password');
// 	// });

// 	// it('should set expected props on second EpoInput', () => {
// 	// 	const secondChild = wrapperEpoInput().at(1);
// 	// 	expect(secondChild.props().name).toEqual('inputR');
// 	// 	expect(secondChild.props().type).toEqual('color');
// 	// 	expect(secondChild.props().label).toEqual('color');
// 	// });

// 	// it('should set expected props on third EpoInput', () => {
// 	// 	const thirdChild = wrapperEpoInput().at(2);
// 	// 	expect(thirdChild.props().name).toEqual('inputS');
// 	// 	expect(thirdChild.props().type).toEqual('date');
// 	// 	expect(thirdChild.props().label).toEqual('date');
// 	// });

// 	// it('should set expected props on fourth EpoInput', () => {
// 	// 	const fourthChild = wrapperEpoInput().at(3);
// 	// 	expect(fourthChild.props().name).toEqual('inputT');
// 	// 	expect(fourthChild.props().type).toEqual('email');
// 	// 	expect(fourthChild.props().label).toEqual('email');
// 	// });

// 	// it('should set expected props on fifth EpoInput', () => {
// 	// 	const fifthChild = wrapperEpoInput().at(4);
// 	// 	expect(fifthChild.props().name).toEqual('inputU');
// 	// 	expect(fifthChild.props().type).toEqual('file');
// 	// 	expect(fifthChild.props().label).toEqual('file');
// 	// });

// 	// it('should set expected props on sixth EpoInput', () => {
// 	// 	const sixthChild = wrapperEpoInput().at(5);
// 	// 	expect(sixthChild.props().name).toEqual('inputV');
// 	// 	expect(sixthChild.props().type).toEqual('number');
// 	// 	expect(sixthChild.props().label).toEqual('number');
// 	// });

// 	// it('should set expected props on seventh EpoInput', () => {
// 	// 	const seventhChild = wrapperEpoInput().at(6);
// 	// 	expect(seventhChild.props().name).toEqual('inputW');
// 	// 	expect(seventhChild.props().type).toEqual('tel');
// 	// 	expect(seventhChild.props().label).toEqual('tel');
// 	// });

// 	// it('should set expected props on eighth EpoInput', () => {
// 	// 	const eighthChild = wrapperEpoInput().at(7);
// 	// 	expect(eighthChild.props().name).toEqual('inputX');
// 	// 	expect(eighthChild.props().type).toEqual('time');
// 	// 	expect(eighthChild.props().label).toEqual('time');
// 	// });

// 	// it('should set expected props on nineth EpoInput', () => {
// 	// 	const ninethChild = wrapperEpoInput().last();
// 	// 	expect(ninethChild.props().name).toEqual('inputY');
// 	// 	expect(ninethChild.props().type).toEqual('url');
// 	// 	expect(ninethChild.props().label).toEqual('url');
// 	// });
// });
