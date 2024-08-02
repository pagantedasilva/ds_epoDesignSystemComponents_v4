import React from 'react';
import '../../../Themes/CssFramework/utilities/sass/main.scss';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

export const Colors = () => {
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
                background-color: var(--epods--color-brand-light);;;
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
        Colors
      </h1>
      <hr />
      <p className="py-s mt-s mb-l">
        <b>
          Convey meaning through color with a handful of color utility classes. Includes support for styling links with
          hover states, too.
        </b>
      </p>
      <div className="bd-callout bd-callout-info">
        <h2 className="h4" id="dealing-with-specificity">
          Dealing with specificity
        </h2>
        <p>
          Sometimes contextual classes cannot be applied due to the specificity of another selector. In some cases, a
          sufficient workaround is to wrap your element’s content in a{' '}
          <code className="highlighter-rouge">&lt;div&gt;</code> with the class.
        </p>
      </div>
      <div className="bd-callout bd-callout-warning">
        <h3 className="h5" id="conveying-meaning-to-assistive-technologies">
          Conveying meaning to assistive technologies
        </h3>
        <p>
          Using color to ad d meaning only provides a visual indication, which will not be conveyed to users of
          assistive technologies – such as screen readers. Ensure that information denoted by the color is either
          obvious from the content itself (e.g. the visible text), or is included through alternative means, such as
          additional text hidden with the <code className="highlighter-rouge">.sr-only</code> class.
        </p>
      </div>
      <h2 id="color" className="mt-l">
        <span className="bd-content-title">Color</span>
      </h2>
      <hr />
      <div className="bd-example border">
        <p className="p-s mb-xs text-primary">
          .text-primary
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-secondary">
          .text-secondary
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-success">
          .text-success
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-danger">
          .text-danger
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-warning">
          .text-warning
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-info">
          .text-info
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-light bg-dark">
          .text-light
          <small className="text-light float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-dark">
          .text-dark
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-body">
          .text-body
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-muted">
          .text-muted
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-white bg-dark">
          .text-white
          <small className="text-light float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-black-50">
          .text-black-50
          <small className="text-dark float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs text-white-50 bg-dark">
          .text-white-50
          <small className="text-light float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            &lt;p class="p-s mb-xs text-primary"&gt;.text-primary&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-secondary"&gt;.text-secondary&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-success"&gt;.text-success&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-danger"&gt;.text-danger&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-warning"&gt;.text-warning&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-info"&gt;.text-info&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-light bg-dark"&gt;.text-light&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-dark"&gt;.text-dark&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-body"&gt;.text-body&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-muted"&gt;.text-muted&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-white bg-dark"&gt;.text-white&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-black-50"&gt;.text-black-50&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs text-white-50 bg-dark"&gt;.text-white-50&lt;/p&gt;
            <br />
          </code>
        </pre>
      </div>
      <h2 id="background-color" className="mt-xl">
        <span className="bd-content-title">Background color</span>
      </h2>
      <p>
        Similar to the contextual text color classes, easily set the background of an element to any contextual class.
        Anchor components will darken on hover, just like the text classes. Background utilities{' '}
        <strong>
          do not set <code className="highlighter-rouge">color</code>
        </strong>
        , so in some cases you’ll want to use <code className="highlighter-rouge">.text-*</code> utilities.
      </p>
      <hr />
      <div className="bd-example border">
        <p className="p-s mb-xs bg-primary text-white">
          .bg-primary
          <small className="text-white float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-secondary">
          .bg-secondary
          <small className="float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-success">
          .bg-success
          <small className="float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-danger">
          .bg-danger
          <small className="float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-warning">
          .bg-warning
          <small className="float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-info">
          .bg-info
          <small className="float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-light">
          .bg-light
          <small className="float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-dark text-white">
          .bg-dark
          <small className="text-white float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-white">
          .bg-white
          <small className="float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-transparent">
          .bg-transparent
          <small className="float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-ds-dark text-white">
          .bg-ds-dark
          <small className="text-white float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
        <p className="p-s mb-xs bg-ds-light">
          .bg-ds-light
          <small className="float-right">(Theme provider var: --epods--color-primary)</small>
        </p>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            &lt;p class="p-s mb-xs bg-primary text-white"&gt;.bg-primary&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-secondary"&gt;.bg-secondary&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-success"&gt;.bg-success&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-danger"&gt;.bg-danger&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-warning"&gt;.bg-warning&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-info"&gt;.bg-info&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-light"&gt;.bg-light&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-dark text-white"&gt;.bg-dark&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-white"&gt;.bg-white&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-transparent"&gt;.bg-transparent&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-ds-dark text-white"&gt;.bg-ds-dark&lt;/p&gt;
            <br />
            &lt;p class="p-s mb-xs bg-ds-light"&gt;.bg-ds-light&lt;/p&gt;
            <br />
          </code>
        </pre>
      </div>
    </main>
  );
};

const infoDescription = {
  mode: 'page',
  name: 'Colors',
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
  title: 'CssFramework/Utilities/Colors',
  parameters: {
    ...Decorator(Primary, <Colors />, PRIMARY_STORY, examplesJson, infoDescription, {}),
  },
};
