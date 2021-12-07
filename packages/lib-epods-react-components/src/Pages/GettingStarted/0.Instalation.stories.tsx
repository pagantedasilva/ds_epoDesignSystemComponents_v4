import React from 'react';

const Story = () => (
	<div className="p-m mx-auto">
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
                border: 1px solid var(--epods--color-border);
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
                background-color: var(--epods--color-brand-light);;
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
		<h1>Initial steps</h1>
		<hr />

		<p>
			This tutorial teaches you how to use and interact with the React component library&nbsp;of the EPO design
			system.
		</p>

		<p>&nbsp;</p>

		<h2>Setup npm for internal EPO components</h2>

		<hr />
		<p>
			Edit or create a&nbsp;<code>.npmrc</code> file or run <code> npm config edit </code> command, and add these
			lines:
		</p>

		<div className="highlight border-bottom border-left border-right">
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

		<h2>Install accessibility tools</h2>

		<hr />

		<h3>Recommended browser extensions</h3>

		<p aria-level="1" paraeid="{f6c5269f-1e59-447f-83ee-ef0a674a4e24}{61}" paraid="686013195" role="heading">
			Please install the following Chrome&nbsp;extensions for accessibility testing:&nbsp;
		</p>

		<ul>
			<li aria-level="1" paraeid="{f6c5269f-1e59-447f-83ee-ef0a674a4e24}{61}" paraid="686013195" role="heading">
				<a href="https://www.deque.com/axe/browser-extensions/">
					axe <sup>TM</sup> Accessibility Browser Extensions
				</a>
				. Some more information in <a href="https://dequeuniversity.com/guide/">Deque official documentation</a>
			</li>
			<li aria-level="1" paraeid="{f6c5269f-1e59-447f-83ee-ef0a674a4e24}{61}" paraid="686013195" role="heading">
				<a href="https://khan.github.io/tota11y/">tota11y</a> (Bookmarklet documentation page)
			</li>
		</ul>
		<p aria-level="1" paraeid="{f6c5269f-1e59-447f-83ee-ef0a674a4e24}{61}" paraid="686013195" role="heading">
			Optionally you can also install:
		</p>

		<ul>
			<li aria-level="1" paraeid="{f6c5269f-1e59-447f-83ee-ef0a674a4e24}{61}" paraid="686013195" role="heading">
				<a href="https://chrome.google.com/webstore/detail/chromelens/idikgljglpfilbhaboonnpnnincjhjkd">
					ChromeLens
				</a>{' '}
				(Chrome web store)
			</li>
			<li aria-level="1" paraeid="{f6c5269f-1e59-447f-83ee-ef0a674a4e24}{61}" paraid="686013195" role="heading">
				<a href="https://chrispederick.com/work/web-developer/">Web Developer</a> (extension webpage)
			</li>
		</ul>

		<p>&nbsp;</p>

		<h2>Setup the IDE</h2>

		<hr />
		<p>The Design System team use the MS Visual Studio code editor with the following configurations:</p>

		<h3 className="mt-l">Recommended extensions for Visual Studio code</h3>

		<p>Please install the following MS Visual Studio code extensions:</p>

		<ul>
			<li>
				<a href="https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint">ESLint</a>&nbsp;(
				<a href="https://eslint.org/">Documentation</a>)
			</li>
			<li>
				<a href="https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode">Prettier</a> (
				<a href="https://prettier.io/">Documentation</a>)
			</li>
		</ul>
		<p>Optionally you can also install:</p>

		<ul>
			<li>
				<a href="https://marketplace.visualstudio.com/items?itemName=MaxvanderSchee.web-accessibility">
					Web Accessibility
				</a>
			</li>
			<li>
				<a href="https://marketplace.visualstudio.com/items?itemName=mkaufman.HTMLHint">HTMLHint</a>
			</li>
			<li>
				<a href="https://marketplace.visualstudio.com/items?itemName=akamud.vscode-caniuse">Can I Use</a>
			</li>
		</ul>

		<h3 className="mt-l">IDE configuration</h3>
		<p>
			In <code>/.vscode/settings.json</code> file:
		</p>

		<div
			className="highlight border-bottom border-left border-right"
			style={{ height: '300px', overflowY: 'auto' }}
		>
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					{`{
	"[javascript]": {
		"editor.defaultFormatter": "esbenp.prettier-vscode",
		"editor.formatOnSave": true,
		"editor.formatOnPaste": true
	},
	"[javascriptreact]": {
		"editor.defaultFormatter": "esbenp.prettier-vscode",
		"editor.formatOnSave": true,
		"editor.formatOnPaste": true
	},
	"[typescript]": {
		"editor.defaultFormatter": "esbenp.prettier-vscode",
		"editor.formatOnSave": true,
		"editor.formatOnPaste": true
	},
	"[typescriptreact]": {
		"editor.defaultFormatter": "esbenp.prettier-vscode",
		"editor.formatOnSave": true,
		"editor.formatOnPaste": true
	},
	"[json]": {
		"editor.defaultFormatter": "esbenp.prettier-vscode",
		"editor.formatOnSave": true,
		"editor.formatOnPaste": true
	},
	"[jsonc]": {
		"editor.defaultFormatter": "esbenp.prettier-vscode",
		"editor.formatOnSave": true,
		"editor.formatOnPaste": true
	},
	"[html]": {
		"editor.defaultFormatter": "esbenp.prettier-vscode",
		"editor.formatOnSave": true,
		"editor.formatOnPaste": true
	},
	"editor.codeActionsOnSave": { "source.fixAll.eslint": true },
	"eslint.validate": [
		"javascript",
		"javascriptreact",
		{
			"autoFix": true,
			"language": "typescript"
		},
		{
			"autoFix": true,
			"language": "typescriptreact"
		}
	],
	"prettier.eslintIntegration": true
}
`}
				</code>
			</pre>
		</div>

		<h3 className="mt-l">Prettier configuration</h3>

		<div className="highlight border-bottom border-left border-right">
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					{`module.exports = {
	semi: true,
	trailingComma: 'all',
	singleQuote: true,
	printWidth: 120,
	tabWidth: 4,
	useTabs: true,
};
`}
				</code>
			</pre>
		</div>
	</div>
);

export default {
	title: 'ComponentsLibrary/GettingStarted',
};

export const InitialSteps = Story.bind({});
