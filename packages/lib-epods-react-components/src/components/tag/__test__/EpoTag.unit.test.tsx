// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Tag as EpoTag } from '../index';

// const engine = new Styletron();

// describe('EpoTag', () => {
// 	it('should render EpoTags and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const handleSelected2 = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoTag type="light" onClick={handleSelected} onActionClick={handleSelected2}>
// 					neutral
// 				</EpoTag>
// 				<EpoTag type="solid" onClick={handleSelected} onActionClick={handleSelected2}>
// 					neutral
// 				</EpoTag>
// 				<EpoTag type="outlined" onClick={handleSelected} onActionClick={handleSelected2}>
// 					neutral
// 				</EpoTag>
// 				<EpoTag closeable={false} type="light">
// 					neutral
// 				</EpoTag>
// 				<EpoTag closeable={false} type="solid">
// 					neutral
// 				</EpoTag>
// 				<EpoTag closeable={false} type="outlined">
// 					neutral
// 				</EpoTag>
// 				<EpoTag closeable={false} type="solid" numberRed>
// 					5
// 				</EpoTag>
// 				<EpoTag closeable={false} type="solid" numberRed>
// 					20
// 				</EpoTag>
// 				<EpoTag closeable={false} type="solid" numberRed>
// 					100
// 				</EpoTag>
// 				<EpoTag closeable={false} type="solid" numberGreen>
// 					5
// 				</EpoTag>
// 				<EpoTag closeable={false} type="solid" numberGreen>
// 					20
// 				</EpoTag>
// 				<EpoTag closeable={false} type="solid" numberGreen>
// 					100
// 				</EpoTag>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});
// });

// describe('renders the EpoTag', () => {
// 	const handleSelected = jest.fn();
// 	const handleSelected2 = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoTag type="light" onClick={handleSelected} onActionClick={handleSelected2}>
// 				neutral
// 			</EpoTag>
// 		</StyletronProvider>,
// 	);

// 	it('should trigger onClick event', () => {
// 		wrapper.invoke('onClick')();
// 		expect(handleSelected).toBeCalled();
// 	});

// 	it('should trigger onActionClick event', () => {
// 		wrapper.invoke('onActionClick')();
// 		expect(handleSelected2).toBeCalled();
// 	});
// });

// describe('renders the EpoTag', () => {
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoTag closeable={true} type="light">
// 				neutral
// 			</EpoTag>
// 			<EpoTag closeable={false} type="solid">
// 				neutral
// 			</EpoTag>
// 			<EpoTag closeable={false} type="outlined">
// 				neutral
// 			</EpoTag>
// 			<EpoTag closeable={false} type="solid" numberRed>
// 				20
// 			</EpoTag>
// 			<EpoTag closeable={false} type="solid" numberGreen>
// 				20
// 			</EpoTag>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoTag = () => wrapper.find(EpoTag);

// 	it('renders expected number of EpoToggle', () => {
// 		expect(wrapperEpoTag()).toHaveLength(5);
// 	});

// 	it('should set expected props on first EpoToggle', () => {
// 		const firstChild = wrapperEpoTag().first();
// 		expect(firstChild.props().closeable).toBeTruthy;
// 		expect(firstChild.props().type).toEqual('light');
// 	});

// 	it('should set expected props on second EpoToggle', () => {
// 		const secondChild = wrapperEpoTag().at(1);
// 		expect(secondChild.props().closeable).toBeFalsy;
// 		expect(secondChild.props().type).toEqual('solid');
// 	});

// 	it('should set expected props on third EpoToggle', () => {
// 		const thirdChild = wrapperEpoTag().at(2);
// 		expect(thirdChild.props().closeable).toBeFalsy;
// 		expect(thirdChild.props().type).toEqual('outlined');
// 	});

// 	it('should set expected props on fourth EpoToggle', () => {
// 		const fourthChild = wrapperEpoTag().at(3);
// 		expect(fourthChild.props().closeable).toBeFalsy;
// 		expect(fourthChild.props().type).toEqual('solid');
// 		expect(fourthChild.props().numberRed).toBeTruthy;
// 	});

// 	it('should set expected props on fifth EpoToggle', () => {
// 		const fifthChild = wrapperEpoTag().last();
// 		expect(fifthChild.props().closeable).toBeFalsy;
// 		expect(fifthChild.props().type).toEqual('solid');
// 		expect(fifthChild.props().numberGreen).toBeTruthy;
// 	});
// });
