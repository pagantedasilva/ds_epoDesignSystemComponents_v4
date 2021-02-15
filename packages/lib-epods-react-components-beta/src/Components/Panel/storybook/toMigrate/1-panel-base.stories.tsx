import React from 'react';
import { storiesOf } from '@storybook/react';

import { Panel as EpoPanel } from '../../../Panel';
import { Button } from '../../../Button';


export default {
	title: 'toMigrate/Panel',
};

storiesOf('ToMigrate/Information/Panel', module).add('Panel Base', () => (
	<>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<EpoPanel
				disabled={false}
				key="1"
				onChange={(e: any) => console.log('onChange', e)}
				onClick={(e: any) => console.log('onClick', e)}
				onKeyDown={(e: any) => console.log('onKeyDown', e)}
				title={(<div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
							<p className="m-0">asdf</p>
							<Button onClick={(e: any) => {
								e.stopPropagation();
								alert("button on header")}}>
								qwert
							</Button>
						</div>)}
			>
				Panel content
			</EpoPanel>
		</div>
	</>
));
