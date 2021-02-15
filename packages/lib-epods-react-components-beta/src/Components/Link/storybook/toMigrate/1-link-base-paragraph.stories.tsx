import React from 'react';
import { storiesOf } from '@storybook/react';
import { Link } from '../..';

export const linkBaseStory = {
	title: 'toMigrate/Link',
	component: Link,
};

storiesOf('ToMigrate/Navigation/Link', module).add('Link paragraph', () => (
	<>
		<p>
		Lorem ipsum dolor sit amet consectetur, <Link url={'#'} label={'Link text'} />{' '} adipisicing elit. 
		Lorem ipsum dolor sit amet consectetur, <Link url={'#'} label={'Link text'} iconBefore="open_in_new" /> adipisicing elit. 
		Lorem ipsum dolor sit amet consectetur, <Link url={'#'} label={'Link text'} iconAfter="open_in_new" /> adipisicing elit.
		</p>
	</>
));
