// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { ProgressBar as EpoProgressBar } from '../index';

// const engine = new Styletron();

// const SUCCESS_VALUE = 100;

// describe('EpoProgressBar', () => {
// 	// const handleSelected = jest.fn();
// 	const handleSelected = 50;

// 	it('should render a simple EpoProgressBars and take a snapshot', () => {
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoProgressBar value={handleSelected} />
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a labeled EpoProgressBars and take a snapshot', () => {
// 		const wrapper2 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoProgressBar value={handleSelected} showLabel />
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper2).toMatchSnapshot();
// 	});

// 	it('should render a custom labeled EpoProgressBars and take a snapshot', () => {
// 		const wrapper3 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoProgressBar
// 					value={handleSelected}
// 					showLabel
// 					getProgressLabel={(currentValue: any, successValue: any) =>
// 						`${currentValue}mb out of ${successValue}mb downloaded`
// 					}
// 				/>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper3).toMatchSnapshot();
// 	});

// 	it('should render a custom EpoProgressBars and take a snapshot', () => {
// 		const wrapper4 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoProgressBar value={handleSelected} barType="custom" />
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper4).toMatchSnapshot();
// 	});
// });

// describe('renders the EpoProgressBar', () => {
// 	// const handleSelected = jest.fn();
// 	const handleSelected = 50;
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoProgressBar value={handleSelected} />
// 			<EpoProgressBar value={handleSelected} showLabel />
// 			<EpoProgressBar
// 				value={handleSelected}
// 				showLabel
// 				getProgressLabel={(currentValue: any, successValue: any) =>
// 					`${currentValue}mb out of ${successValue}mb downloaded`
// 				}
// 			/>
// 			<EpoProgressBar value={handleSelected} barType="custom" />
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoProgressBar = () => wrapper.find(EpoProgressBar);

// 	it('renders expected number of EpoProgressBar', () => {
// 		expect(wrapperEpoProgressBar()).toHaveLength(4);
// 	});

// 	it('should set expected props on first EpoProgressBar', () => {
// 		const firstChild = wrapperEpoProgressBar().first();
// 		expect(firstChild.props().showLabel).toBeFalsy;
// 	});

// 	it('should set expected props on second EpoProgressBar', () => {
// 		const secondChild = wrapperEpoProgressBar().at(1);
// 		expect(secondChild.props().showLabel).toBeTruthy;
// 	});

// 	it('should set expected props on third EpoProgressBar', () => {
// 		const thirdChild = wrapperEpoProgressBar().at(2);
// 		expect(thirdChild.props().showLabel).toBeTruthy;
// 	});

// 	it('should set expected props on fourth EpoProgressBar', () => {
// 		const fourthChild = wrapperEpoProgressBar().last();
// 		expect(fourthChild.props().barType).toEqual('custom');
// 	});
// });
