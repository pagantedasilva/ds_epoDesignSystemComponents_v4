import React from 'react';
import '../../../Themes/CssFramework/layout/sass/main.scss';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'CssFramework/Utilities',
	parameters: {
		docs: {
			page: () => (
				<div className="">
					<Sizing />
				</div>
			),
		},
	},
};
export const Sizing = () => {
	return (
		<main role="main" className="p-m w-lg-16-24 mx-auto">
			<style>
				{`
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
                background-color: var(--epods--color-brand-light);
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

			<h1 className="bd-title" id="content">
				Sizing
			</h1>
			<hr />
			<p className="bd-lead">Easily make an element as wide or as tall with our width and height utilities.</p>

			<h2 id="relative-to-the-parent">
				<span className="bd-content-title">Relative to the parent</span>
			</h2>
			<p>
				Width and height utilities are generated from the <code>$sizes</code> Sass map in{' '}
				<code>_variables.scss</code>. Includes support for <code>25%</code>, <code>50%</code>, <code>75%</code>,{' '}
				<code>100%</code>, and <code>auto</code> by default. Modify those values as you need to generate
				different utilities here.
			</p>
			<div className="bd-example">
				<div className="w-25 p-s mb-xs text-light bg-primary">Width 25%</div>
				<div className="w-50 p-s mb-xs text-light bg-primary">Width 50%</div>
				<div className="w-75 p-s mb-xs text-light bg-primary">Width 75%</div>
				<div className="w-100 p-s mb-xs text-light bg-primary">Width 100%</div>
				<div className="w-auto p-s mb-xs text-light bg-primary">Width auto</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html"></code>
				</pre>
			</div>
			<div className="bd-example">
				<div className="bg-light" style={{ height: '100px' }}>
					<div className="h-25 d-inline-block bg-primary text-light mr-xs" style={{ width: '120px' }}>
						Height 25%
					</div>
					<div className="h-50 d-inline-block bg-primary text-light mr-xs" style={{ width: '120px' }}>
						Height 50%
					</div>
					<div className="h-75 d-inline-block bg-primary text-light mr-xs" style={{ width: '120px' }}>
						Height 75%
					</div>
					<div className="h-100 d-inline-block bg-primary text-light mr-xs" style={{ width: '120px' }}>
						Height 100%
					</div>
					<div className="h-auto d-inline-block bg-primary text-light mr-xs" style={{ width: '120px' }}>
						Height auto
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html"></code>
				</pre>
			</div>
			<p>
				You can also use <code>max-width: 100%;</code> and <code>max-height: 100%;</code> utilities as needed.
			</p>
			<div className="bd-example">
				<svg
					className="bd-placeholder-img mw-100"
					width="100%"
					height="100"
					xmlns="http://www.w3.org/2000/svg"
					role="img"
					aria-label="Placeholder: Max-width 100%"
					preserveAspectRatio="xMidYMid slice"
					focusable="false"
				>
					<title>Placeholder</title>
					<rect width="100%" height="100%" fill="#6c757d"></rect>
					<text x="50%" y="50%" fill="#dee2e6" dy=".3em">
						Max-width 100%
					</text>
				</svg>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html"></code>
				</pre>
			</div>
			<div className="bd-example">
				<div className="bg-light" style={{ height: '100px' }}>
					<div className="mh-100 bg-dark" style={{ width: '100px', height: '200px' }}>
						Max-height 100%
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html"></code>
				</pre>
			</div>
			<h2 id="relative-to-the-viewport">
				<span className="bd-content-title">Relative to the viewport</span>
			</h2>
			<p>You can also use utilities to set the width and height relative to the viewport.</p>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html"></code>
				</pre>
			</div>
		</main>
	);
};
