import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tag as EpoTag } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-tag-' });

export default {
	title: 'Tag',
};

storiesOf('Tag', module).add('Tag Base', () => (
	<StyletronProvider value={engine}>
		<EpoTag type={'light'} closeable={false}>
			light
		</EpoTag>
		<EpoTag type={'solid'} closeable={false}>
			solid
		</EpoTag>
		<EpoTag type={'outlined'} closeable={false}>
			outlined
		</EpoTag>
	</StyletronProvider>
));
