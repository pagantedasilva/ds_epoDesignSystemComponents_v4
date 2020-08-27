import React from 'react';
import '@epo/css-framework-alpha/lib/index.min.css';
import './App.css';
import { Header } from '../../lib-epods-react-components/src/components/header';
import Main from './Main';
import { actions } from './Appcopy';

const App = () => {
	return (
		// TODO: fix parser error
		<>
			<div className="epo-flex epo-flex-flow-column" style={{ height: '100%' }}>
				<div className="">
					<Header appName={'EPO Product'} headerActions={actions} />
				</div>
				<div className="epo-flex-grow" style={{ overflow: 'hidden' }}>
					<Main />
				</div>
			</div>
		</>
	);
};

export default App;
