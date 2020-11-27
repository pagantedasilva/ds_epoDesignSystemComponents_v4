import React, { useState } from 'react';
import { Button as EpoButton } from '../../Button';
import { Drawer as EpoDrawer } from '../../Drawer';

function DrawerExample(props: any) {
	const [openDrawer, setOpenDrawer] = useState(false);
	const { type } = props;

	return (
		<div>
			<EpoButton
				onClick={() => {
					setOpenDrawer(true);
				}}
			>
				{`Open Drawer ${type}`}
			</EpoButton>

			<EpoDrawer
				anchor={type}
				title={`Drawer on ${type}`}
				isOpen={openDrawer}
				onClose={() => {
					setOpenDrawer(false);
				}}
			>
				<p>Content</p>
			</EpoDrawer>
		</div>
	);
}

export default DrawerExample;
