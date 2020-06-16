import React, { Component } from 'react';
import { Toggle as EpoToggle } from '../../../src';

export default class ToggleExample extends Component<any, any> {
	constructor(props: any) {
		super(props);
		this.state = {
			checked: props.checked,
		};
	}
	render() {
		const { type, disabled, text, checkmarkType, checkmarkIcon, onChange, ...rest } = this.props;
		const { checked } = this.state;
		return (
			<div>
				<EpoToggle
					{...rest}
					checkmarkType={checkmarkType}
					checkmarkIcon={checkmarkIcon}
					literalType={type}
					checked={checked}
					disabled={disabled}
					onChange={(event: any) => {
						this.setState({ checked: !checked });
						onChange && onChange(event);
					}}
				>
					{text}
				</EpoToggle>
			</div>
		);
	}
}
