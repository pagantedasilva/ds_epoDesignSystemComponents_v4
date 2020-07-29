import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link as EpoLink } from '../../..';
import { withKnobs } from '@storybook/addon-knobs';
import { engine } from './1-link-playground.stories';
// import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';

// export default {
// 	title: 'NavLink',
// 	decorators: [withKnobs],
// };

// storiesOf('NavLink', module)
// 	.addParameters({
// 		info: { disable: false, propTables: [EpoLink], inline: true },
// 	})
// 	.add('NavLink playground', () => (
// 		<StyletronProvider value={engine}>
// 			<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
// 				<Router>
// 					<EpoLink navLink={{ to: '/bar', label: 'NavLink' }} />
// 					<EpoLink navLink={{ to: '/foo', label: 'NavLink' }} />
// 					<Switch>
// 						<Route exact path="/bar">
// 							BAR
// 						</Route>
// 						<Route path="/foo">FOO</Route>
// 					</Switch>
// 				</Router>
// 			</div>
// 		</StyletronProvider>
// 	));
