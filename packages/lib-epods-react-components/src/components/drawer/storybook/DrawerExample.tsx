import React, { Component } from 'react';
import { Button as EpoButton } from '../../..';
import { Drawer as EpoDrawer } from '../../..';

class DrawerExample extends Component<any, any> {
	constructor(props: any) {
		super(props);
		this.state = {
			openDrawer: false,
		};
	}

	render() {
		const { type } = this.props;
		const { openDrawer } = this.state;
		return (
			<div>
				<EpoButton
					onClick={() => {
						this.setState({ openDrawer: true });
					}}
				>
					{`Open Drawer ${type}`}
				</EpoButton>

				<EpoDrawer
					anchor={type}
					title={`Drawer on ${type}`}
					isOpen={openDrawer}
					onClose={() => {
						this.setState({ openDrawer: false });
					}}
				>
					<p>
						Content
					</p>
				</EpoDrawer>
			</div>
		);
	}
}

export default DrawerExample;
