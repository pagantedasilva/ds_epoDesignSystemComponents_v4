import React from 'react';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

export const Borders = () => {
  return (
    <main role="main" className="p-m w-lg-16-24 mx-auto">
      <style>
        {`
            .bd-example-border-utils [class^="border"] {
                display: inline-block;
                width: 50px;
                height: 50px;
                margin: 2px;
                background-color: var(--epods--color-bg-canvas);
            }
            .bd-example-border-utils-0 [class^="border"] {
                border: 1px solid var(--epods--color-border);
            }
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
                background-color: var(--epods--color-bg-inactive);;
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
        Borders
      </h1>
      <hr />
      <p className="py-s mt-s mb-l">
        <b>
          Use border utilities to quickly style the border and border-radius of an element. Great for images, buttons,
          or any other element.
        </b>
      </p>
      <h2 id="border">Border</h2>
      <p>Use border utilities to add or remove an element’s borders. Choose from all borders or one at a time.</p>
      <hr />
      <h3 id="additive" className="mt-l">
        <span className="bd-content-title">Additive</span>
      </h3>
      <div className="bd-example border bd-example-border-utils">
        <span className="border"></span>
        <span className="border-top"></span>
        <span className="border-right"></span>
        <span className="border-bottom"></span>
        <span className="border-left"></span>
        <br />
        <small className="float-right pb-s">(Theme provider var: --epods--color-border)</small>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            &lt;span class="border"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border-top"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border-right"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border-bottom"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border-left"&gt;&lt;/span&gt;
            <br />
          </code>
        </pre>
      </div>
      <h3 id="subtractive" className="mt-l">
        <span className="bd-content-title">Subtractive</span>
      </h3>
      <div className="bd-example border bd-example-border-utils bd-example-border-utils-0">
        <span className="border-0"></span>
        <span className="border-top-0"></span>
        <span className="border-right-0"></span>
        <span className="border-bottom-0"></span>
        <span className="border-left-0"></span>
        <br />
        <small className="float-right pb-s">(Theme provider var: --epods--color-border)</small>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            &lt;span class="border-0"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border-top-0"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border-right-0"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border-bottom-0"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border-left-0"&gt;&lt;/span&gt;
            <br />
          </code>
        </pre>
      </div>
      <h2 id="border-color" className="mt-xl">
        <span className="bd-content-title">Border color</span>
      </h2>
      <p>Change the border color using utilities built on our theme colors.</p>
      <hr />
      <div className="bd-example border bd-example-border-utils">
        <span className="border border-primary"></span>
        <span className="border border-secondary"></span>
        <span className="border border-success"></span>
        <span className="border border-danger"></span>
        <span className="border border-warning"></span>
        <span className="border border-info"></span>
        <span className="border border-light"></span>
        <span className="border border-dark"></span>
        <span className="border border-white"></span>
        <span className="border border-brand-light"></span>
        <span className="border border-brand-dark"></span>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            &lt;span class="border border-primary"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-secondary"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-success"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-danger"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-warning"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-info"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-light"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-dark"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-white"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-brand-light"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-brand-dark"&gt;&lt;/span&gt;
            <br />
          </code>
        </pre>
      </div>
      <h2 id="border-radius" className="mt-xl">
        <span className="bd-content-title">Border-radius</span>
      </h2>
      <p>Add classes to an element to easily round its corners.</p>
      <hr />
      <div className="bd-example border bd-example-border-utils">
        <span className="border border-dark rounded"></span>
        <span className="border border-dark rounded-top"></span>
        <span className="border border-dark rounded-right"></span>
        <span className="border border-dark rounded-bottom"></span>
        <span className="border border-dark rounded-left"></span>
        <span className="border border-dark rounded-circle"></span>
        <span className="border border-dark rounded-0"></span>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            &lt;span class="border border-dark rounded"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-dark rounded-top"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-dark rounded-right"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-dark rounded-bottom"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-dark rounded-left"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-dark rounded-circle"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-dark rounded-0"&gt;&lt;/span&gt;
            <br />
          </code>
        </pre>
      </div>
      <h2 id="sizes" className="mt-xl">
        <span className="bd-content-title">Sizes</span>
      </h2>
      <p>
        Use <code className="highlighter-rouge">.rounded-lg</code> or{' '}
        <code className="highlighter-rouge">.rounded-sm</code> for larger or smaller border-radius.
      </p>
      <hr />
      <div className="bd-example  bd-example-border-utils">
        <span className="border border-dark rounded-sm"></span>
        <span className="border border-dark rounded"></span>
        <span className="border border-dark rounded-lg"></span>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            &lt;span class="border border-dark rounded-sm"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-dark rounded"&gt;&lt;/span&gt;
            <br />
            &lt;span class="border border-dark rounded-lg"&gt;&lt;/span&gt;
            <br />
          </code>
        </pre>
      </div>
    </main>
  );
};

const infoDescription = {
  mode: 'page',
  name: 'Borders',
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
  title: 'CssFramework/Utilities/Borders',
  parameters: {
    ...Decorator(Primary, <Borders />, PRIMARY_STORY, examplesJson, infoDescription, {}),
  },
};
