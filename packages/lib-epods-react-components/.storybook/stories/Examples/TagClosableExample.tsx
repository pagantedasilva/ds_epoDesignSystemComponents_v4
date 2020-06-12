import React, { Component } from 'react';
import { Tag as EpoTag } from '../../../src';

class TagClosableExample extends Component<any, any> {
	constructor(props: any) {
		super(props);
		this.state = {
			tagLight: true,
			tagSolid: true,
			tagOutlined: true,
		};
	}

	onTagLightClosed = () => {
		this.setState({ tagLight: false });
	};

	onTagLightSolid = () => {
		this.setState({ tagSolid: false });
	};

	onTagLightOutlined = () => {
		this.setState({ tagOutlined: false });
	};

	render() {
		const { key, item } = this.props;
		const { tagLight, tagSolid, tagOutlined } = this.state;
		return (
			<div key={Date.now() + '-' + key} style={{ flexDirection: 'column' }}>
				{tagLight && (
					<EpoTag key={Date.now() + '--' + key} type="light" onActionClick={this.onTagLightClosed}>
						{item.kind}
					</EpoTag>
				)}
				{tagSolid && (
					<EpoTag key={Date.now() + '---' + key} type="solid" onActionClick={this.onTagLightSolid}>
						{item.kind}
					</EpoTag>
				)}
				{tagOutlined && (
					<EpoTag key={Date.now() + '----' + key} type="outlined" onActionClick={this.onTagLightOutlined}>
						{item.kind}
					</EpoTag>
				)}
			</div>
		);
	}
}

export default TagClosableExample;
