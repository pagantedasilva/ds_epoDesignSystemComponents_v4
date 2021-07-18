import React from 'react';

const Story = () => (
	<>
		<style>
			{`
            .bd-example-border-utils [class^="border"] {
                display: inline-block;
                width: 5rem;
                height: 5rem;
                margin: .25rem;
                background-color: #f9f9f9;
            }
            .bd-example-border-utils-0 [class^="border"] {
                border: 1px solid var(--epods--border-color);
            }
            .bd-example {
                position: relative;
                padding: 1rem;
                border-style: solid;
                border-color: #f8f9fa;
                border-width: .2rem;
            }
            .highlight {
				line-height: var(--epods--line-height-base-p);
                padding: 1rem;
                margin-bottom: 1rem;
                background-color: #f8f9fa;
                -ms-overflow-style: -ms-autohiding-scrollbar;
            }
            .highlighter-rouge {
                    padding: 2px 4px;
                    font-size: 90%;
                    color: #c7254e;
                    background-color: #f9f2f4;
                    border-radius: 4px;
                    font-size: 14px; 
                    font-weight: 700; 
                    line-height: 28px;
            }
            `}
		</style>
		<p>
			The components of the EPO design system are both available as a React library and as a web components
			library (the latter for use in non-React applications). The underlying implementation of the
			components&nbsp;is the same, but the components are wrapped to provide the two APIs.
		</p>

		<p>
			This tutorial teaches you how to use and interact with the React component library&nbsp;of the EPO design
			system.
		</p>

		<p>
			Components are distributed as ES modules and as UDM modules. To use them efficiently, you need to have a
			project that&nbsp;handles them, like the one that is created with{' '}
			<a href="https://github.com/facebook/create-react-app">Create React App</a>.
		</p>

		<p>If you already have an existing project that handles ES modules, feel free to skip directly to step #1.</p>

		<p>&nbsp;</p>

		<h3>0. Creating a new project</h3>

		<hr />
		<p>You will need to have Node installed on your machine to handle dependencies.</p>

		<p>
			<strong>npm&nbsp;</strong>is a package manager for <strong>Node.js</strong> based projects. npm&nbsp;comes
			pre-installed with <a href="https://nodejs.org/en/">Node.js. </a>
			<strong>Git</strong> application is also highly&nbsp;recommended.
		</p>

		<p>For EPO employees using an EPO computer, please send a request for installing all the software needed.</p>

		<p>Create a new project by running:</p>

		<div className="highlight">
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					{`npx create-react-app myApp
cd myApp npm run start`}
				</code>
			</pre>
		</div>

		<p>&nbsp;</p>

		<h3>1. Setup npm for internal EPO components</h3>

		<hr />
		<p>
			Edit or create a&nbsp;<code>.npmrc</code> file or run <code> npm config edit </code> command, and add these
			lines:
		</p>

		<div className="highlight">
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					{`@epo:registry=https://npms.internal.epo.org/repository/npm-private
proxy=http://thproxylb.internal.epo.org:8080/
https-proxy=http://thproxylb.internal.epo.org:8080/
loglevel=notice`}
				</code>
			</pre>
		</div>

		<p>&nbsp;</p>

		<h3>2. Installing components library</h3>

		<hr />
		<h4>Install the library as a dependency</h4>

		<div className="highlight">
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					npm install @epo/epods-react-components npm install @epo/css-framework-fonts
				</code>
			</pre>
		</div>

		<p>The components available in this library are:</p>

		<table
			border="0"
			cellpadding="0"
			cellspacing="0"
			height="132"
			width="705"
			className="tablesaw tablesaw-stack"
			data-tablesaw-mode="stack"
			data-tablesaw-minimap=""
		>
			<tbody>
				<tr>
					<td>
						<ul>
							<li>Dropdown</li>
							<li>RadioButton</li>
							<li>Checkbox</li>
							<li>Tabs</li>
							<li>ContextMenu</li>
							<li>Upload</li>
							<li>Table</li>
							<li>Item</li>
							<li>ListBox</li>
							<li>ComboBox</li>
							<li>TextField</li>
							<li>Panel</li>
							<li>Icon</li>
							<li>Card</li>
							<li>ProgressBar</li>
							<li>Slider</li>
						</ul>
					</td>
					<td>
						<ul>
							<li>Feedback</li>
							<li>Notification</li>
							<li>Tag</li>
							<li>Toggle</li>
							<li>Tooltip</li>
							<li>TableTree</li>
							<li>Link</li>
							<li>Button</li>
							<li>ProgressSteps</li>
							<li>NumberedSteps</li>
							<li>Dialog</li>
							<li>Drawer</li>
							<li>Datepicker</li>
							<li>Input</li>
							<li>Breadcrumbs</li>
						</ul>
					</td>
				</tr>
			</tbody>
		</table>
		<p>&nbsp;</p>

		<h3>3. Installing a CSS framework</h3>

		<hr />
		<div className="highlight">
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					npm install @epo/css-framework
				</code>
			</pre>
		</div>

		<p>&nbsp;</p>

		<h3>4. Adding a CSS framework to your project</h3>

		<hr />
		<p>In the main index file of your React project you can add a built CSS file in this way:</p>

		<div className="highlight">
			<pre>
				<code className="language-javascript hljs " style={{ overflowX: 'auto' }}>
					{`import '@epo/css-framework/lib/index.min.css'`}
				</code>
			</pre>
		</div>

		<p>&nbsp;</p>

		<h3>5. Peer dependencies</h3>

		<hr />
		<h4>React</h4>

		<p>
			Not surprisingly, in order to use the EPO design system React components, your application's
			package.json&nbsp;will need a dependency on&nbsp;a compatible version of React.
		</p>

		<h4>Styletron</h4>

		<p>
			Styletron is a toolkit for component-oriented styling, one of the open-source libraries currently available
			for&nbsp;CSS-in-JS styling. Many of the EPO Design System components are based on the open-source library
			"Base Web" and this&nbsp;uses Styletron as a peer dependency to style all the elements, so you need to add
			them as dependencies too.
		</p>

		<div className="highlight">
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					npm install styletron-engine-atomic styletron-react
				</code>
			</pre>
		</div>

		<p>
			If your project is using typescript&nbsp;please&nbsp;do not forget to install the types of those libraries
			too as devDependencies:
		</p>

		<div className="highlight">
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					{`npm install --save-dev @types/styletron-react @types/styletron-engine-atomic`}
				</code>
			</pre>
		</div>

		<p>
			To use EPO Components, you need to do a small setup and wrap the root of your application with
			StyletronProvider components. Following our app example, go to src/index.js and wrap the App component like
			this:
		</p>

		<div className="highlight">
			<pre>
				<code className="language-javascript hljs " style={{ overflowX: 'auto' }}>
					{`import {Client as Styletron} from 'styletron-engine-atomic';
import {Provider as StyletronProvider} from 'styletron-react';
import { Theme, BaseProvider } from "@epo/epods-react-components/lib/Themes";

const engine = new Styletron();

ReactDOM.render(
	<StyletronProvider value={engine}>
		<BaseProvider theme={Theme}>
			<App />
		</BaseProvider>
	</StyletronProvider>,
	document.getElementById('root'),
);`}
				</code>
			</pre>
		</div>

		<p>&nbsp;</p>

		<h3>6. Adding your first component</h3>

		<hr />
		<p>
			Once the components installation is finished, import the components in your application to make them
			available to your browser.
		</p>

		<p>
			If you want to use&nbsp;a <a href="/designsystemmaster/assets/forms/checkbox">Checkbox</a>&nbsp;component:
		</p>

		<div className="highlight">
			<pre>
				<code className="language-javascript hljs " style={{ overflowX: 'auto' }}>
					{`import { Checkbox } from '@epo/epods-react-components/lib/Components/Checkbox';
import from '@epo/css-framework-fonts/lib/index.min.css';`}
				</code>
			</pre>
		</div>

		<p>Later in your app, use them as any other react component:</p>

		<div className="highlight">
			<pre>
				<code className="language-haml hljs xml" style={{ overflowX: 'auto' }}>
					{`<Checkbox checked>Testing</Checkbox>`}
				</code>
			</pre>
		</div>

		<p>&nbsp;</p>

		<h3>Extra 1:&nbsp;avoid typical cache errors</h3>

		<hr />
		<p>
			Sometimes npm needs to remove the cache, or maybe you want&nbsp;to be sure you are doing a clean
			installation.
		</p>

		<p>Here&nbsp;are 3 commands to clean the project:</p>

		<p>
			<strong>Clear npm cache:</strong>
		</p>

		<p>
			<code className="highlighter-rouge">npm cache clean --force</code>
		</p>

		<p>
			<strong>Remove all node_modules folders (recursively):</strong>
		</p>

		<p>
			<code className="highlighter-rouge">find . -type d -name 'node_modules' -exec rm -rf {} \;</code>
		</p>

		<p>
			<strong>Remove all package-lock.json files&nbsp;(recursively):</strong>
		</p>

		<p>
			<code className="highlighter-rouge">find . -type f -name 'package-lock.json' -exec rm -rf {} \;</code>
		</p>

		<p className="alert alert-warning">
			These are Linux native commands. Under Windows OS it can be run with a Git Bash application.
		</p>
	</>
);

export default {
	title: 'ComponentsLibrary/GettingStarted',
};

export const SimpleReactApp = Story.bind({});
