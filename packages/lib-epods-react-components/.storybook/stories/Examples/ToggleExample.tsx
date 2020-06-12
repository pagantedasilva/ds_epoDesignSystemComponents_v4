import React, { Component } from 'react';
import { Toggle as EpoToggle } from '../../../src';

export default class ToggleExample extends Component<any, any> {
	constructor(props: any) {
		super(props);
		this.state = {
			checked: false,
		};
	}
	render() {
		const { type, disabled, text, checkmarkType, ...rest } = this.props;
		const { checked } = this.state;
		return (
			<div>
				<EpoToggle
					{...rest}
					checkmarkType={checkmarkType}
					literalType={type}
					checked={checked}
					disabled={disabled}
					onChange={() => {
						this.setState({ checked: !checked });
					}}
				>
					{text}
				</EpoToggle>
			</div>
		);
	}
}
