import React from 'react';
import { storiesOf } from '@storybook/react';
import { Demo } from './view';
import { DocContext } from '../doc';

export default {
	title: 'ContextMenu',
};

// const renderContextMenus = icons.map((item, key) => <EpoContextMenu key={Date.now() + '-' + key} icon={item}></EpoContextMenu>);

<<<<<<< HEAD:packages/lib-epods-react-components/src/components/context-menu/storybook/1-context-playground.stories.tsx
storiesOf('Experimental/ContextMenu', module)
.addParameters({
	info: {
		disable: false,
		propTables: [DocContext],
		inline: true,
		source: false,
		text: `
=======
storiesOf('ContextMenu', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocContext],
			inline: true,
			source: false,
			text: `
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5:packages/lib-epods-react-components/src/components/context-menu/storybook/1-context-playground.sto_ries.tsx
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
