import React from 'react';
import { Header } from '../../Header';
import Main from './Main';
import { actions } from './Data';
// import './App.css';

// TODO: need to define templates
// NOTE: to developers: if you copy the entire file please uncomment this line.
// import '@epo/css-framework-alpha/lib/index.min.css';

const App: React.FC = () => {
	return (
		<div className="epo-flex epo-flex-flow-column" style={{ height: '100%' }}>
			<Header appName={'EPO Product'} headerActions={actions}
					isDrawer={true} />
			<div className="epo-flex-grow" style={{ overflow: 'hidden' }}>
				<Main />
			</div>
		</div>
	);
};

export default App;
