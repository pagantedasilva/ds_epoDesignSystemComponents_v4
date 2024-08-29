import React from 'react';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

export const Sizing = () => {
  return (
    <main role="main" className="p-m w-lg-16-24 mx-auto">
      <style>
        {`
            .bd-example {
                position: relative;
                padding: 10px;
                border-style: solid;
                border-color: #f8f9fa;
                border-width: 2px;
            }
            .highlight {
				line-height: var(--epods--line-height-p);
                padding: 10px;
                margin-bottom: 10px;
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
        Width and height utilities are generated from the <code>$sizes</code> Sass map in <code>_variables.scss</code>.
        Includes support for <code>25%</code>, <code>50%</code>, <code>75%</code>, <code>100%</code>, and{' '}
        <code>auto</code> by default. Modify those values as you need to generate different utilities here.
      </p>
      <div className="bd-example border">
        <div className="w-25 p-s mb-xs bg-light border">Width 25%</div>
        <div className="w-50 p-s mb-xs bg-light border">Width 50%</div>
        <div className="w-75 p-s mb-xs bg-light border">Width 75%</div>
        <div className="w-100 p-s mb-xs bg-light border">Width 100%</div>
        <div className="w-auto p-s mb-xs bg-light border">Width auto</div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="w-25 p-s mb-xs bg-light border">Width 25%</div>
<div className="w-50 p-s mb-xs bg-light border">Width 50%</div>
<div className="w-75 p-s mb-xs bg-light border">Width 75%</div>
<div className="w-100 p-s mb-xs bg-light border">Width 100%</div>
<div className="w-auto p-s mb-xs bg-light border">Width auto</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border mt-m">
        <div className="w-4-24 w-md-24-24 p-s d-inline-block m-xs bg-light border">Width 4/24</div>
        <div className="w-12-24 w-md-20-24 p-s d-inline-block m-xs bg-light border">Width 12/24</div>
        <div className="w-15-24 p-s d-inline-block m-xs bg-light border">Width 15/24</div>
        <div className="w-20-24 w-md-12-24 p-s d-inline-block m-xs bg-light border">Width 20/24</div>
        <div className="w-24-24 w-md-4-24 p-s d-inline-block m-xs bg-light border">Width 24/24</div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="w-4-24 w-md-24-24 p-s d-inline-block m-xs bg-light border">Width 4/24</div>
<div className="w-12-24 w-md-20-24 p-s d-inline-block m-xs bg-light border">Width 12/24</div>
<div className="w-15-24 p-s d-inline-block m-xs bg-light border">Width 15/24</div>
<div className="w-20-24 w-md-12-24 p-s d-inline-block m-xs bg-light border">Width 20/24</div>
<div className="w-24-24 w-md-4-24 p-s d-inline-block m-xs bg-light border">Width 24/24</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border mt-m">
        <div style={{ height: '100px' }}>
          <div className="h-25 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 25%</div>
          <div className="h-50 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 50%</div>
          <div className="h-75 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 75%</div>
          <div className="h-100 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 100%</div>
          <div className="h-auto w-4-24 p-s d-inline-block bg-light border mr-xs">Height auto</div>
        </div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div style={{ height: '100px' }}>
	<div className="h-25 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 25%</div>
	<div className="h-50 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 50%</div>
	<div className="h-75 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 75%</div>
	<div className="h-100 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 100%</div>
	<div className="h-auto w-4-24 p-s d-inline-block bg-light border mr-xs">Height auto</div>
</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border mt-m">
        <div style={{ height: '100px' }}>
          <div className="h-4-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 4/24</div>
          <div className="h-8-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 8/24</div>
          <div className="h-16-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 16/24</div>
          <div className="h-18-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 18/24</div>
          <div className="h-24-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 24/24</div>
        </div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div style={{ height: '100px' }}>
	<div className="h-4-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 4/24</div>
	<div className="h-8-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 8/24</div>
	<div className="h-16-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 16/24</div>
	<div className="h-18-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 18/24</div>
	<div className="h-24-24 w-4-24 p-s d-inline-block bg-light border mr-xs">Height 24/24</div>
</div>`}
          </code>
        </pre>
      </div>
      <p>
        You can also use <code>max-width: 100%;</code> and <code>max-height: 100%;</code> utilities as needed.
      </p>
      <div className="bd-example border">
        <div className="mw-100 p-s m-xs bg-light border">
          Max width 100%: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore
          eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
          mollit anim id est laborum.
        </div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code
            className="language-html"
            data-lang="html"
          >{`<div className="mw-100 p-s m-xs bg-light border">Max width 100%: ...</div>`}</code>
        </pre>
      </div>
      <div className="bd-example border">
        <div className="bg-light" style={{ height: '100px' }}>
          <div className="mh-100 bg-light border" style={{ width: '100px', height: '200px' }}>
            Max-height 100%
          </div>
        </div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">{`<div className="bg-light" style={{ height: '100px' }}>
	<div className="mh-100 bg-light border" style={{ width: '100px', height: '200px' }}>
		Max-height 100%
	</div>
</div>`}</code>
        </pre>
      </div>
      <h2 id="relative-to-the-viewport" className="mt-l">
        <span className="bd-content-title">Relative to the viewport</span>
      </h2>

      <p>You can also use utilities to set the width and height relative to the viewport.</p>

      <ul>
        <li>
          <b>.vh-100:</b> height: 100vh{' '}
        </li>
        <li>
          <b>.min-vh-100:</b> min-height: 100vh{' '}
        </li>
        <li>
          <b>.vw-100:</b> height: 100vw{' '}
        </li>
        <li>
          <b>.min-vw-100:</b> min-height: 100vw{' '}
        </li>
      </ul>
    </main>
  );
};

const infoDescription = {
  mode: 'page',
  name: 'Sizing',
  version: 'v3.0.25',
  category: 'Utilities',
  type: 'CSS',
  drupal: '',
  figma: '',
  storybook: '',
  repository: '',
  changelog: [
    { type: 'RELEASE', version: '3.0.0', description: 'New major version released.' },
    { type: 'Feature', version: '3.0.2', description: "New 'large' size available." },
    {
      type: 'Feature',
      version: '3.0.6',
      description: "New property: 'ellipsis', it changes the responsive behaviour of the label.",
    },
  ],
};

const examplesJson = [];

export default {
  title: 'CssFramework/Utilities/Sizing',
  parameters: {
    ...Decorator(Primary, <Sizing />, PRIMARY_STORY, examplesJson, infoDescription, {}),
  },
};
