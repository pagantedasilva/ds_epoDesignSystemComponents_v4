import React from 'react';
import { linkTo } from '@storybook/addon-links';
import Welcome from '@storybook/react/dist/demo/Welcome';

import { Client as Styletron } from 'styletron-engine-atomic';

export default {
	title: 'Welcome',
};

// const engine
export const engine = new Styletron({ prefix: 'epo_' });

export const toStorybook = () => <Welcome showApp={linkTo('Button')} />;

toStorybook.story = {
	name: 'to Storybook',
};
