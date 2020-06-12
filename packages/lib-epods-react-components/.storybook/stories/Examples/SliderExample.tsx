import React, { Component } from 'react';
import { Slider as EpoSlider } from '../../../src';
// import { withPermissionsProps } from '../../../src';

class SliderExample extends Component<any, any> {
	constructor(props: any) {
		super(props);
		this.state = {
			value: props.value,
		};
	}

	onChange = (e: { value: number[] }) => {
		this.setState({ value: e.value });
	};

	componentDidUpdate(prevProps: { value: any }) {
		if (this.props.value !== prevProps.value) {
			this.setState({ value: this.props.value });
		}
	}
	render() {
		const { sliderType, max, min } = this.props;
		return (
			<div>
				{sliderType && (
					<EpoSlider
						allowed={this.props.allowed}
						denied={this.props.denied}
						displayMode={this.props.displayMode}
						value={this.state.value}
						min={min}
						max={max}
						sliderType="custom"
						onChange={this.onChange}
					/>
				)}

				{!sliderType && (
					<EpoSlider
						allowed={this.props.allowed}
						denied={this.props.denied}
						displayMode={this.props.displayMode}
						value={this.state.value}
						min={min}
						max={max}
						onChange={this.onChange}
					/>
				)}
			</div>
		);
	}
}

export default SliderExample;
