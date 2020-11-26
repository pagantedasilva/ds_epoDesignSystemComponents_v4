// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Slider as EpoSlider } from '../index';

// const engine = new Styletron();

// describe('EpoSlider', () => {
// 	it('should render a EpoSlider and take a snapshot', () => {
// 		const value = [60];
// 		const handleSelected = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoSlider value={value} onChange={handleSelected} />
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a EpoSlider with range and take a snapshot', () => {
// 		const valueR = [60];
// 		const handleSelected = jest.fn();
// 		const wrapper2 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoSlider value={valueR} onChange={handleSelected} />
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper2).toMatchSnapshot();
// 	});

// 	it('should render a EpoSlider overrides usage and take a snapshot', () => {
// 		const valueC = [60];
// 		const handleSelected = jest.fn();
// 		const wrapper3 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoSlider value={valueC} min={100} max={500} step={10} sliderType="custom" onChange={handleSelected} />
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper3).toMatchSnapshot();
// 	});
// });

// describe('renders the EpoSlider', () => {
// 	const value = [60];
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoSlider value={value} onChange={handleSelected} />
// 		</StyletronProvider>,
// 	);

// 	it('should trigger onChange event', () => {
// 		wrapper.invoke('onChange')();
// 		expect(handleSelected).toBeCalled();
// 	});
// });

// describe('renders the EpoSlider', () => {
// 	const value = [60];
// 	const valueR = [60];
// 	const valueC = [60];
// 	const handleSelected = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoSlider value={value} onChange={handleSelected} />
// 			<EpoSlider value={valueR} onChange={handleSelected} />
// 			<EpoSlider value={valueC} min={100} max={500} step={10} sliderType="custom" onChange={handleSelected} />
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoSlider = () => wrapper.find(EpoSlider);

// 	it('renders expected number of EpoSlider', () => {
// 		expect(wrapperEpoSlider()).toHaveLength(3);
// 	});

// 	it('should set expected props on first EpoSlider', () => {
// 		const firstChild = wrapperEpoSlider().first();
// 		expect(firstChild.props().value).toEqual(value);
// 	});

// 	it('should set expected props on second EpoSlider', () => {
// 		const secondChild = wrapperEpoSlider().at(1);
// 		expect(secondChild.props().value).toEqual(valueR);
// 	});

// 	it('should set expected props on third EpoSlider', () => {
// 		const fourthChild = wrapperEpoSlider().last();
// 		expect(fourthChild.props().value).toEqual(valueC);
// 		expect(fourthChild.props().min).toEqual(100);
// 		expect(fourthChild.props().max).toEqual(500);
// 		expect(fourthChild.props().step).toEqual(10);
// 		expect(fourthChild.props().sliderType).toEqual('custom');
// 	});
// });
