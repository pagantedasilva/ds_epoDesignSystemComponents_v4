import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../..';

// const engine
import { engine } from './1-input-base.stories';

export default {
	title: 'Input',
};

storiesOf('Form/Input', module).add('clearable', () => (
	<StyletronProvider value={engine}>
<<<<<<< HEAD:packages/lib-epods-react-components/src/components/input/storybook/2-input-label.stories.tsx
		<EpoTextField  placeholder="Placeholder" clearable />
=======
		<EpoTextField placeholder="Placeholder" label="Input label" />
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5:packages/lib-epods-react-components/src/components/input/storybook/2-input-label.sto_ries.tsx
	</StyletronProvider>
));
