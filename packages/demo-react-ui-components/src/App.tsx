import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';

import { Button } from '@epo/epods-react-components-alpha';

const App: React.FC = () => {

	const engine = new Styletron({ prefix: 'epo_' });

	return (
		<StyletronProvider value={engine}>
		<Button>Hello</Button>
		</StyletronProvider>
	);
};

export default App;
