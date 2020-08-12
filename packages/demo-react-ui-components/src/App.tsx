import React from 'react';
import '@epo/css-framework-alpha/lib/index.min.css';
import './App.css';
import { Link, Header, Button, Panel as EpoPanel, Input as EpoTextField, SideBar as EpoSidebar, EpoCard, Icon, Textarea, FormControl, EpoDropdown } from '@epo/epods-react-components-alpha';
import Main from './Main';
import { actions, users, content } from './Appcopy';

const App: React.FC = () => {
	const [value, setValue] = React.useState([]);
	
	const textareaHandler = (e: any) => {
		setValue(e.target.value);
	};

	return (
		<div className="epo-flex epo-flex-flow-column" style={{height: '100%'}}>
			<div className="">	
				<Header
					appName={'EPO Product'}
					headerActions={actions}
					isDrawer={true}
					drawerTitle={'Management tools'}
					drawerItems={users}
					isOpenDrawer={false}
					drawerItemSelected={'events'}
					leftSection={<Link>Menu</Link>}
					left2Section={<Link>Menu</Link>}
					centerSection={<Link>Menu</Link>}
					rightSection={<Link>Logout</Link>}
				/>
			</div>
			<div className="epo-flex-grow" style={{overflow: 'hidden'}}>
				
			<Main>

			</Main>
			</div>
			<div className="">	
				<Header
					appName={'EPO Product'}
					headerActions={actions}
					isDrawer={true}
					drawerTitle={'Management tools'}
					drawerItems={users}
					isOpenDrawer={false}
					drawerItemSelected={'events'}
					rightSection={<Link>Logout</Link>}
				/>
			</div>
		</div>
	);
};

export default App;
