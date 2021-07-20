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

		<div className="highlight" style={{ height: '300px', overflowY: 'auto' }}>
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

		<h3 className="mt-l">Lint configuration</h3>

		<div className="highlight" style={{ height: '300px', overflowY: 'auto' }}>
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					{`module.exports = {
	parserOptions: {
		ecmaVersion: 2018, // Allows for the parsing of modern ECMAScript features
		sourceType: 'module', // Allows for the use of imports
		ecmaFeatures: {
			jsx: true, // Allows for the parsing of JSX
		},
	},
	extends: [
		'plugin:react/recommended', // Uses the recommended rules from @eslint-plugin-react
		'prettier/react',
		'plugin:@typescript-eslint/recommended', // Uses the recommended rules from the @typescript-eslint/eslint-plugin
		'prettier/@typescript-eslint', // Uses eslint-config-prettier to disable ESLint rules from @typescript-eslint/eslint-plugin that would conflict with prettier
		'plugin:jsx-a11y/recommended',
		'plugin:jest/recommended',
		'plugin:jest/style',
		'plugin:jest-formatting/recommended',
		'plugin:prettier/recommended', // IMPORTANT: Make sure this is always the last configuration in the extends array. Enables eslint-plugin-prettier and displays prettier errors as ESLint errors.
	],
	ignorePatterns: [
		'**/coverage',
		'**/lib',
		'**/node_modules',
		'**/.storybook',
		'**/config-files',
		'**/__tests__',
		'**/*.log',
		'**/*.mdx',
		'**/*.scss',
	],
	rules: {
		'@typescript-eslint/no-empty-interface': 'off',
		'@typescript-eslint/interface-name-prefix': ['error', 'always'],
		'react-hooks/rules-of-hooks': 'warn',
		'react-hooks/exhaustive-deps': 'warn',
	},
	plugins: [
		'react',
		'react-hooks',
		'@typescript-eslint',
		'jsx-a11y',
		'jest',
		'jest-formatting',
		'prettier', // Leave this as the last plugin!
	],
};
`}
				</code>
			</pre>
		</div>

		<h3 className="mt-l">StyleLint configuration</h3>

		<div className="highlight" style={{ height: '300px', overflowY: 'auto' }}>
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					{`module.exports = {
	extends: 'stylelint-config-recommended',
	ignoreFiles: [
		'**/coverage/**',
		'**/lib/**',
		'**/node_modules/**',
		'**/*.md',
		'**/.storybook/**',
		'**/codepoints/**',
		'**/docs/**',
		'**/config-files/**',
		'**/Components/**/*.scss',
		'**/__tests__/**',
	],
	plugins: ['stylelint-scss'],
	rules: {
		'at-rule-no-unknown': null,
		'scss/at-rule-no-unknown': true,
	},
};`}
				</code>
			</pre>
		</div>

		<h3 className="mt-l">Prettier configuration</h3>

		<div className="highlight">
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

		<h3 className="mt-l">TsConfig file</h3>

		<div className="highlight" style={{ height: '300px', overflowY: 'auto' }}>
			<pre>
				<code className="language-bash hljs " style={{ overflowX: 'auto' }}>
					{`{
	"compilerOptions": {
		"rootDir": "src",
		"declaration": true,
		"declarationDir": "lib",
		// "target": "es6",
		"target": "es5",
		// "lib": ["dom", "dom.iterable", "esnext"],
		"lib": ["esnext", "dom"],
		"sourceMap": true,
		"allowJs": true,
		"skipLibCheck": true,
		"esModuleInterop": true,
		"downlevelIteration": true,
		"allowSyntheticDefaultImports": true,
		"strict": true,
		"forceConsistentCasingInFileNames": false,
		"module": "esnext",
		"moduleResolution": "node",
		"resolveJsonModule": true,
		"isolatedModules": true,
		"noEmit": true,
		"jsx": "react",
		"baseUrl": "./",
    	"types": ["cypress", "cypress-axe", "node", "jest", "@testing-library/jest-dom"]
	},
	"include": ["src/**/*"],
	"exclude": ["node_modules", "build", "storybook-static", "src/**/*.stories.tsx", "**/*.spec.ts"]
}
`}
				</code>
			</pre>
		</div>

		<p>&nbsp;</p>

		<h2>Avoid typical cache errors</h2>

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

export const Instalation = Story.bind({});
