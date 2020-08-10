// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { ButtonGroup } from '../index';
// import { Icon as EpoIcon } from '../../icon';

// const engine = new Styletron();

// describe('ButtonGroup', () => {
// 	it('should render tree primary ButtonGroup and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<ButtonGroup theme="primary compact" onClick={handleSelected}>
// 					Primary
// 				</ButtonGroup>
// 				<ButtonGroup theme="primary default" onClick={handleSelected}>
// 					Primary
// 				</ButtonGroup>
// 				<ButtonGroup theme="primary large" onClick={handleSelected}>
// 					Primary
// 				</ButtonGroup>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render tree secondary ButtonGroup and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<ButtonGroup theme="secondary compact" onClick={handleSelected}>
// 					Primary
// 				</ButtonGroup>
// 				<ButtonGroup theme="secondary default" onClick={handleSelected}>
// 					Primary
// 				</ButtonGroup>
// 				<ButtonGroup theme="secondary large" onClick={handleSelected}>
// 					Primary
// 				</ButtonGroup>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render tree tertiary ButtonGroup and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<ButtonGroup theme="tertiary compact" onClick={handleSelected}>
// 					Primary
// 				</ButtonGroup>
// 				<ButtonGroup theme="tertiary default" onClick={handleSelected}>
// 					Primary
// 				</ButtonGroup>
// 				<ButtonGroup theme="tertiary large" onClick={handleSelected}>
// 					Primary
// 				</ButtonGroup>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render tree ButtonGroup and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<ButtonGroup theme="primary" onClick={handleSelected}>
// 					<EpoIcon icon="warning" />
// 				</ButtonGroup>

// 				<ButtonGroup isLoading onClick={handleSelected}>
// 					Loading
// 				</ButtonGroup>

// 				<ButtonGroup disabled onClick={handleSelected}>
// 					Disabled
// 				</ButtonGroup>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});
// });

// describe('renders the ButtonGroup', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<ButtonGroup theme="primary compact" onClick={handleSelected}>
// 				Primary
// 			</ButtonGroup>
// 		</StyletronProvider>,
// 	);
// 	const wrapperButtonGroup = () => wrapper.find(ButtonGroup);
// 	const firstChild = wrapperButtonGroup().first();

// 	it('should set expected props on ButtonGroup', () => {
// 		expect(firstChild.props().disabled).toBeFalsy;
// 		expect(firstChild.props().isLoading).toBeFalsy;
// 		expect(firstChild.props().isSelected).toBeFalsy;
// 	});

// 	it('should set expected props on ButtonGroup', () => {
// 		expect(wrapper.props().multiple).not.toBeDefined();
// 		expect(wrapper.props().isLoading).not.toBeDefined();
// 		expect(wrapper.props().isSelected).not.toBeDefined();
// 		wrapper.setProps({ multiple: true });
// 		expect(firstChild.props().isLoading).toBeTruthy;
// 		expect(firstChild.props().isSelected).toBeTruthy;
// 	});
// });

// describe('renders the ButtonGroup', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<ButtonGroup theme="primary compact" onClick={handleSelected}>
// 				Primary
// 			</ButtonGroup>
// 			<ButtonGroup theme="secondary default" onClick={handleSelected}>
// 				Primary
// 			</ButtonGroup>
// 			<ButtonGroup theme="tertiary large" onClick={handleSelected}>
// 				Primary
// 			</ButtonGroup>
// 		</StyletronProvider>,
// 	);
// 	const wrapperButtonGroup = () => wrapper.find(ButtonGroup);

// 	it('renders expected number of ButtonGroup', () => {
// 		expect(wrapperButtonGroup()).toHaveLength(3);
// 	});

// 	it('should set expected props on first ButtonGroup', () => {
// 		const firstChild = wrapperButtonGroup().first();
// 		expect(firstChild.props().theme).toEqual('primary compact');
// 	});

// 	it('should set expected props on second EpoToggle', () => {
// 		const secondChild = wrapperButtonGroup().at(1);
// 		expect(secondChild.props().theme).toEqual('secondary default');
// 	});

// 	it('should set expected props on third ButtonGroup', () => {
// 		const lastChild = wrapperButtonGroup().last();
// 		expect(lastChild.props().theme).toEqual('tertiary large');
// 	});
// });

// describe('renders the ButtonGroup', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<ButtonGroup theme="primary compact" onClick={handleSelected}>
// 				Primary
// 			</ButtonGroup>
// 		</StyletronProvider>,
// 	);

// 	it('should trigger onChange event', () => {
// 		wrapper.invoke('onClick')();
// 		expect(handleSelected).toHaveBeenCalled();
// 	});

// 	it('should set disabled as expected', () => {
// 		expect(wrapper.props().disabled).not.toBeDefined();
// 		wrapper.setProps({ disabled: true });
// 		expect(wrapper.props().disabled).toBeTruthy;
// 	});

// 	it('shouldn´t trigger onChange event', () => {
// 		wrapper.invoke('onClick')();
// 		expect(jest.fn()).not.toHaveBeenCalled();
// 	});
// });
