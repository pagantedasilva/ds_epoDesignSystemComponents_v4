// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { EpoButton } from '../index';
// import { Icon as EpoIcon } from '../../icon';

// const engine = new Styletron();

// describe('EpoButton', () => {
// 	it('should render tree primary EpoButton and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoButton theme="primary compact" onClick={handleSelected}>
// 					Primary
// 				</EpoButton>
// 				<EpoButton theme="primary default" onClick={handleSelected}>
// 					Primary
// 				</EpoButton>
// 				<EpoButton theme="primary large" onClick={handleSelected}>
// 					Primary
// 				</EpoButton>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render tree secondary EpoButton and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoButton theme="secondary compact" onClick={handleSelected}>
// 					Primary
// 				</EpoButton>
// 				<EpoButton theme="secondary default" onClick={handleSelected}>
// 					Primary
// 				</EpoButton>
// 				<EpoButton theme="secondary large" onClick={handleSelected}>
// 					Primary
// 				</EpoButton>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render tree tertiary EpoButton and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoButton theme="tertiary compact" onClick={handleSelected}>
// 					Primary
// 				</EpoButton>
// 				<EpoButton theme="tertiary default" onClick={handleSelected}>
// 					Primary
// 				</EpoButton>
// 				<EpoButton theme="tertiary large" onClick={handleSelected}>
// 					Primary
// 				</EpoButton>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render tree EpoButton and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoButton theme="primary" onClick={handleSelected}>
// 					<EpoIcon icon="warning" />
// 				</EpoButton>

// 				<EpoButton isLoading onClick={handleSelected}>
// 					Loading
// 				</EpoButton>

// 				<EpoButton disabled onClick={handleSelected}>
// 					Disabled
// 				</EpoButton>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});
// });

// describe('renders the EpoButton', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoButton theme="primary compact" onClick={handleSelected}>
// 				Primary
// 			</EpoButton>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoButton = () => wrapper.find(EpoButton);
// 	const firstChild = wrapperEpoButton().first();

// 	it('should set expected props on EpoButton', () => {
// 		expect(firstChild.props().disabled).toBeFalsy;
// 		expect(firstChild.props().isLoading).toBeFalsy;
// 		expect(firstChild.props().isSelected).toBeFalsy;
// 	});

// 	it('should set expected props on EpoButton', () => {
// 		expect(wrapper.props().multiple).not.toBeDefined();
// 		expect(wrapper.props().isLoading).not.toBeDefined();
// 		expect(wrapper.props().isSelected).not.toBeDefined();
// 		wrapper.setProps({ multiple: true });
// 		expect(firstChild.props().isLoading).toBeTruthy;
// 		expect(firstChild.props().isSelected).toBeTruthy;
// 	});
// });

// describe('renders the EpoButton', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoButton theme="primary compact" onClick={handleSelected}>
// 				Primary
// 			</EpoButton>
// 			<EpoButton theme="secondary default" onClick={handleSelected}>
// 				Primary
// 			</EpoButton>
// 			<EpoButton theme="tertiary large" onClick={handleSelected}>
// 				Primary
// 			</EpoButton>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoButton = () => wrapper.find(EpoButton);

// 	it('renders expected number of EpoButton', () => {
// 		expect(wrapperEpoButton()).toHaveLength(3);
// 	});

// 	it('should set expected props on first EpoButton', () => {
// 		const firstChild = wrapperEpoButton().first();
// 		expect(firstChild.props().theme).toEqual('primary compact');
// 	});

// 	it('should set expected props on second EpoToggle', () => {
// 		const secondChild = wrapperEpoButton().at(1);
// 		expect(secondChild.props().theme).toEqual('secondary default');
// 	});

// 	it('should set expected props on third EpoButton', () => {
// 		const lastChild = wrapperEpoButton().last();
// 		expect(lastChild.props().theme).toEqual('tertiary large');
// 	});
// });

// describe('renders the EpoButton', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoButton theme="primary compact" onClick={handleSelected}>
// 				Primary
// 			</EpoButton>
// 		</StyletronProvider>,
// 	);

// 	it('should trigger onChange event', () => {
// 		wrapper.invoke('onClick')();
// 		expect(handleSelected).toBeCalled();
// 	});

// 	it('should set disabled as expected', () => {
// 		expect(wrapper.props().disabled).not.toBeDefined();
// 		wrapper.setProps({ disabled: true });
// 		expect(wrapper.props().disabled).toBeTruthy;
// 	});

// 	it('shouldn´t trigger onChange event', () => {
// 		wrapper.invoke('onClick')();
// 		expect(jest.fn()).not.toBeCalled();
// 	});
// });
