import React from 'react';

import { storiesOf } from '@storybook/react';

import { Tag } from '../../';


export default {
	title: 'toMigrate/Tag',
};

storiesOf('ToMigrate/Information/Tag', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
			inline: true,
			source: false,
			text: `
	export const Demo = () => {
		return (		
			<Tag>default</Tag>
			<Tag>long text inside the tag</Tag>
		);
	};`,
		},
	})
	.add('Tag spacing', () => (
		<>
			<Tag className="mr-xl">default</Tag>
			<Tag>long text inside the tag</Tag>
		</>
	));
