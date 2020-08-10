// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Tooltip as EpoTooltip } from '../index';

// const engine = new Styletron();

// describe('EpoTooltip', () => {
// 	it('should render a top EpoTooltip and take a snapshot', () => {
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoTooltip content="Hello, there!" position="top">
// 					<span>Hover this item</span>
// 				</EpoTooltip>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a bottom EpoTooltip and take a snapshot', () => {
// 		const wrapper2 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoTooltip content="Hello, there!" position="bottom">
// 					<span>Hover this item</span>
// 				</EpoTooltip>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper2).toMatchSnapshot();
// 	});

// 	it('should render a left EpoTooltip and take a snapshot', () => {
// 		const wrapper3 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoTooltip content="Hello, there!" position="left">
// 					<span>Hover this item</span>
// 				</EpoTooltip>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper3).toMatchSnapshot();
// 	});

// 	it('should render a right EpoTooltip and take a snapshot', () => {
// 		const wrapper4 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoTooltip content="Hello, there!" position="right">
// 					<span>Hover this item</span>
// 				</EpoTooltip>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper4).toMatchSnapshot();
// 	});
// });

// describe('renders the EpoTooltip', () => {
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoTooltip content="Hello, there!" position="top">
// 				<span>Hover this item</span>
// 			</EpoTooltip>
// 			<EpoTooltip content="Hello, there!" position="bottom">
// 				<span>Hover this item</span>
// 			</EpoTooltip>
// 			<EpoTooltip content="Hello, there!" position="left">
// 				<span>Hover this item</span>
// 			</EpoTooltip>
// 			<EpoTooltip content="Hello, there!" position="right">
// 				<span>Hover this item</span>
// 			</EpoTooltip>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoTooltip = () => wrapper.find(EpoTooltip);

// 	it('renders expected number of EpoTooltip', () => {
// 		expect(wrapperEpoTooltip()).toHaveLength(4);
// 	});

// 	it('should set expected props on first EpoTooltip', () => {
// 		const firstChild = wrapperEpoTooltip().first();
// 		expect(firstChild.props().content).toEqual('Hello, there!');
// 		expect(firstChild.props().position).toEqual('top');
// 	});

// 	it('should set expected props on second EpoTooltip', () => {
// 		const secondChild = wrapperEpoTooltip().at(1);
// 		expect(secondChild.props().content).toEqual('Hello, there!');
// 		expect(secondChild.props().position).toEqual('bottom');
// 	});

// 	it('should set expected props on third EpoTooltip', () => {
// 		const thirdChild = wrapperEpoTooltip().at(2);
// 		expect(thirdChild.props().content).toEqual('Hello, there!');
// 		expect(thirdChild.props().position).toEqual('left');
// 	});

// 	it('should set expected props on fourth EpoTooltip', () => {
// 		const fourthChild = wrapperEpoTooltip().last();
// 		expect(fourthChild.props().content).toEqual('Hello, there!');
// 		expect(fourthChild.props().position).toEqual('right');
// 	});
// });
