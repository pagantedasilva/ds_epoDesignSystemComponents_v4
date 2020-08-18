import React from 'react';

import { Header } from '../../../header';
import Main from './Main';
import { actions } from './Data';

const App: React.FC = () => {
	return (
		<div className="epo-flex epo-flex-flow-column" style={{ height: '100%' }}>
			<div className="">
				<Header appName={'EPO Product'} headerActions={actions} />
			</div>
			<div className="epo-flex-grow" style={{ overflow: 'hidden' }}>
				<Main />
			</div>
		</div>
	);
};

export default App;
