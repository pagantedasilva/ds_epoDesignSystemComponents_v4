import React from 'react';


import { storiesOf } from '@storybook/react';
import { Tag } from '../../';


export default {
	title: 'toMigrate/Tag',
};

storiesOf('ToMigrate/Information/Tag', module).add('Tag variants', () => (
	<>
		<Tag variant="light">light</Tag>
		<Tag variant="solid">solid</Tag>
		<Tag variant="outlined">outlined</Tag>
		{/* TODO: change to mdx documentation */}
	</>
));
