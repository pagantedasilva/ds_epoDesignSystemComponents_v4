import React from 'react';
import { storiesOf } from '@storybook/react';
import { Demo } from './view';
import { DocContext } from '../doc';

export default {
	title: 'ContextMenu',
};

// const renderContextMenus = icons.map((item, key) => <EpoContextMenu key={Date.now() + '-' + key} icon={item}></EpoContextMenu>);

storiesOf('Experimental/ContextMenu', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocContext],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			const items = [
				{
					label: 'File',
					items: [
						{
							label: 'New',
							items: [
								{
									label: 'ContextMenuProps',
								},
								{
									label: 'Video',
								},
							],
						},
						{
							label: 'Delete',
						},
					]
				}
			];
			return (
				<>
					<ContextMenu model={items} ref={cm} />
					<p onContextMenu={e => cm.current.show(e)}>Click me!</p>
				</>
			);
		};`,
		},
	})
	.add('ContextMenu playground', () => (
		<div>
			<Demo></Demo>
		</div>
	));
