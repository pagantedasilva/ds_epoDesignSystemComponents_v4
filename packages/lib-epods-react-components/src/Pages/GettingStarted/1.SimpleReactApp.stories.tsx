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
					{`npx create-react-app myApp --template typescript
cd myApp npm run start`}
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
					npm install @epo/epods-react-components
				</code>
			</pre>
		</div>

		<p>The components available in this library are:</p>
		<div style={{ height: '400px', overflowY: 'auto' }}>
			<table className="table table-bordered table-striped w-100">
				<thead>
					<tr>
						<th>Group</th>
						<th>Asset</th>
						<th>Type</th>
						<th>Version</th>
						<th>Based on</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>Basics</td>
						<td>Dropdown</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>RadioButton</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Checkbox</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Tabs</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>ContextMenu</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Upload</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Table</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Item</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>ListBox</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>ComboBox</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>TextField</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Panel</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Icon</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Card</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>ProgressBar</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Slider</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Feedback</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Notification</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Tag</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Toggle</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Tooltip</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>TableTree</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Link</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Button</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>ProgressSteps</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>NumberedSteps</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Dialog</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Drawer</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Datepicker</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Input</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
					<tr>
						<td>Basics</td>
						<td>Breadcrumbs</td>
						<td>Component</td>
						<td>2.1</td>
						<td>Base UI</td>
					</tr>
				</tbody>
			</table>
		</div>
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
