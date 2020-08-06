// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Drawer as EpoDrawer } from '../index';

// const engine = new Styletron();

// describe('EpoDrawer', () => {
// 	it('should render a left EpoDrawer and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoDrawer onClose={handleSelected} isOpen={true} position={'left'}>
// 					Side Panel Header
// 					<hr />
// 					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
// 					Maecenas aliquet mauris ut tempus.
// 				</EpoDrawer>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a right EpoDrawer and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper2 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoDrawer onClose={handleSelected} isOpen={true} position={'right'}>
// 					Side Panel Header
// 					<hr />
// 					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
// 					Maecenas aliquet mauris ut tempus.
// 				</EpoDrawer>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper2).toMatchSnapshot();
// 	});

// 	it('should render a top EpoDrawer and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper3 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoDrawer onClose={handleSelected} isOpen={true} position={'top'}>
// 					Side Panel Header
// 					<hr />
// 					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
// 					Maecenas aliquet mauris ut tempus.
// 				</EpoDrawer>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper3).toMatchSnapshot();
// 	});

// 	it('should render a bottom EpoDrawer and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const wrapper4 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoDrawer onClose={handleSelected} isOpen={true} position={'bottom'}>
// 					Side Panel Header
// 					<hr />
// 					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
// 					Maecenas aliquet mauris ut tempus.
// 				</EpoDrawer>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper4).toMatchSnapshot();
// 	});
// });

// describe('renders the EpoDrawer', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoDrawer onClose={handleSelected} isOpen={true} position={'left'}>
// 				Side Panel Header
// 				<hr />
// 				Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
// 				Maecenas aliquet mauris ut tempus.
// 			</EpoDrawer>
// 		</StyletronProvider>,
// 	);

// 	it('should trigger onClose event', () => {
// 		wrapper.invoke('onClose')();
// 		expect(handleSelected).toBeCalled();
// 	});
// });

// describe('renders the EpoDrawer', () => {
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoDrawer onClose={handleSelected} isOpen={true} position={'left'}>
// 				Side Panel Header
// 				<hr />
// 				Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
// 				Maecenas aliquet mauris ut tempus.
// 			</EpoDrawer>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoDrawer = () => wrapper.find(EpoDrawer);

// 	it('should set expected props on first EpoDrawer', () => {
// 		const firstChild = wrapperEpoDrawer().first();
// 		expect(firstChild.props().isOpen).toBeTruthy;
// 		expect(firstChild.props().position).toEqual('left');
// 	});
// });
