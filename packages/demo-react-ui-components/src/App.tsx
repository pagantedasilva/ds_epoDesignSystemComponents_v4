import React from 'react';
import '@epo/css-framework-alpha/lib/index.min.css';
import './App.css';
import { Link, Header, Button, Panel as EpoPanel, Input as EpoTextField, SideBar as EpoSidebar, EpoCard, Icon, Textarea, FormControl, EpoDropdown } from '@epo/epods-react-components-alpha';
import Main from './Main';
import { actions, users, content } from './Appcopy';

const App: React.FC = () => {
	const [value, setValue] = React.useState([]);

	return (
		<div className="epo-flex epo-flex-flow-column" style={{height: '100%'}}>
			<div className="">	
				<Header appName={'EPO Product'} headerActions={actions} />
			</div>
			<div className="epo-flex-grow" style={{overflow: 'hidden'}}>
				<Main />
			</div>
		</div>
	);
};

export default App;
