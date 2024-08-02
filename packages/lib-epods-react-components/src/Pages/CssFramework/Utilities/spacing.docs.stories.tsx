import React from 'react';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

export const Spacing = () => {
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
      <h1 className="bd-title" id="content">
        Spacing
      </h1>
      <hr />
      <p className="py-s mt-s mb-l">
        <b>
          The framework includes a wide range of shorthand responsive margin and padding utility classes to modify an
          element’s appearance.
        </b>
      </p>

      <h4 id="how-it-works">
        <span className="bd-content-title">How it works</span>
      </h4>
      <p>
        Assign responsive-friendly <code>margin</code> or <code>padding</code> values to an element or a subset of its
        sides with shorthand classes. Includes support for individual properties, all properties, and vertical and
        horizontal properties. Classes are built from a default Sass map ranging from <code>2px</code> to{' '}
        <code>30px</code>.
      </p>
      <h4 id="notation">
        <span className="bd-content-title">Notation</span>
      </h4>
      <p>
        Spacing utilities that apply to all breakpoints, from <code>xs</code> to <code>xl</code>, have no breakpoint
        abbreviation in them. This is because those classes are applied from <code>min-width: 0</code> and up, and thus
        are not bound by a media query. The remaining breakpoints, however, do include a breakpoint abbreviation.
      </p>
      <p>
        The classes are named using the format <code>{`{property}{sides}-{size}`}</code> for <code>xs</code> and{' '}
        <code>{`{property}{sides}-{breakpoint}-{size}`}</code> for <code>sm</code>, <code>md</code>, <code>lg</code>,
        and <code>xl</code>.
      </p>
      <p>
        Where <em>property</em> is one of:
      </p>
      <dl>
        <dt className="flex-basis-2-24">m</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set <code>margin</code>
        </dd>
        <dt className="flex-basis-2-24">p</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set <code>padding</code>
        </dd>
      </dl>
      <p>
        Where <em>sides</em> is one of:
      </p>
      <dl>
        <dt className="flex-basis-2-24">t</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set <code>margin-top</code> or <code>padding-top</code>
        </dd>
        <dt className="flex-basis-2-24">b</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set <code>margin-bottom</code> or <code>padding-bottom</code>
        </dd>
        <dt className="flex-basis-2-24">l</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set <code>margin-left</code> or <code>padding-left</code>
        </dd>
        <dt className="flex-basis-2-24">r</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set <code>margin-right</code> or <code>padding-right</code>
        </dd>
        <dt className="flex-basis-2-24">x</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set both <code>*-left</code> and <code>*-right</code>
        </dd>
        <dt className="flex-basis-2-24">y</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set both <code>*-top</code> and <code>*-bottom</code>
        </dd>
        <dt className="flex-basis-2-24">blank</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set a <code>margin</code> or <code>padding</code> on all 4 sides of the element
        </dd>
      </dl>
      <p>
        Where <em>size</em> is one of:
      </p>
      <dl>
        <dt className="flex-basis-2-24">0</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that eliminate the <code>margin</code> or <code>padding</code> by setting it to <code>0</code>
        </dd>
        <dt className="flex-basis-2-24">xs</dt>{' '}
        <dd className="flex-basis-22-24">
          - (by default) for classes that set the <code>margin</code> or <code>padding</code> to{' '}
          <code>--epods--space-inset-xs</code>
        </dd>
        <dt className="flex-basis-2-24">s</dt>{' '}
        <dd className="flex-basis-22-24">
          - (by default) for classes that set the <code>margin</code> or <code>padding</code> to{' '}
          <code>--epods--space-inset-s</code>
        </dd>
        <dt className="flex-basis-2-24">m</dt>{' '}
        <dd className="flex-basis-22-24">
          - (by default) for classes that set the <code>margin</code> or <code>padding</code> to{' '}
          <code>--epods--space-inset-m</code>
        </dd>
        <dt className="flex-basis-2-24">l</dt>{' '}
        <dd className="flex-basis-22-24">
          - (by default) for classes that set the <code>margin</code> or <code>padding</code> to{' '}
          <code>--epods--space-inset-l</code>
        </dd>
        <dt className="flex-basis-2-24">xl</dt>{' '}
        <dd className="flex-basis-22-24">
          - (by default) for classes that set the <code>margin</code> or <code>padding</code> to{' '}
          <code>--epods--space-inset-xl</code>
        </dd>
        <dt className="flex-basis-2-24">auto</dt>{' '}
        <dd className="flex-basis-22-24">
          - for classes that set the <code>margin</code> to auto
        </dd>
      </dl>
      <p>
        Where <em>size</em> per viewport is one of:
      </p>
      <table className="table table-bordered table-striped w-100">
        <thead>
          <tr>
            <th style={{ width: '8%' }} scope="row" className="text-right pr-xs">
              Viewport
            </th>
            <th style={{ width: '19%' }} scope="col" className="text-center">
              --epods--space-inset-xs
            </th>
            <th style={{ width: '19%' }} scope="col" className="text-center">
              --epods--space-inset-s
            </th>
            <th style={{ width: '19%' }} scope="col" className="text-center">
              --epods--space-inset-m
            </th>
            <th style={{ width: '19%' }} scope="col" className="text-center">
              --epods--space-inset-l
            </th>
            <th style={{ width: '19%' }} scope="col" className="text-center">
              --epods--space-inset-xl
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" className="text-right pr-xs">
              <span>XS</span>
            </th>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
          </tr>
          <tr>
            <th scope="row" className="text-right pr-xs">
              <span>SM</span>
            </th>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
          </tr>
          <tr>
            <th scope="row" className="text-right pr-xs">
              <span>MD</span>
            </th>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
          </tr>
          <tr>
            <th scope="row" className="text-right pr-xs">
              <span>LG</span>
            </th>
            <td className="text-center">
              <span>3px</span>
            </td>
            <td className="text-center">
              <span>7px</span>
            </td>
            <td className="text-center">
              <span>14px</span>
            </td>
            <td className="text-center">
              <span>28px</span>
            </td>
            <td className="text-center">
              <span>56px</span>
            </td>
          </tr>
          <tr>
            <th scope="row" className="text-right pr-xs">
              <span>XL2 (base)</span>
            </th>
            <td className="text-center">
              <span>4px</span>
            </td>
            <td className="text-center">
              <span>8px</span>
            </td>
            <td className="text-center">
              <span>16px</span>
            </td>
            <td className="text-center">
              <span>32px</span>
            </td>
            <td className="text-center">
              <span>64px</span>
            </td>
          </tr>
          <tr>
            <th scope="row" className="text-right pr-xs">
              <span>XXL</span>
            </th>
            <td className="text-center">
              <span>5px</span>
            </td>
            <td className="text-center">
              <span>9px</span>
            </td>
            <td className="text-center">
              <span>18px</span>
            </td>
            <td className="text-center">
              <span>36px</span>
            </td>
            <td className="text-center">
              <span>72px</span>
            </td>
          </tr>
          <tr>
            <th scope="row" className="text-right pr-xs">
              <span>XXXL</span>
            </th>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
          </tr>
          <tr>
            <th scope="row" className="text-right pr-xs">
              <span>XXXL2</span>
            </th>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
            <td className="text-center">
              <span>-</span>
            </td>
          </tr>
        </tbody>
      </table>
      <h2 id="examples" className="mt-xl">
        <span className="bd-content-title">Examples</span>
      </h2>
      <p>Here are some representative examples of these classes:</p>
      <hr />
      <div className="bd-clipboard"></div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-scss" data-lang="scss">
            {`.mt-0 {
  margin-top: 0 !important;
}

.ml-1 {
  margin-left: ($spacer * .25) !important;
}

.px-2 {
  padding-left: ($spacer * .5) !important;
  padding-right: ($spacer * .5) !important;
}

.p-3 {
  padding: $spacer !important;
}`}
          </code>
        </pre>
      </div>
      <h3 id="horizontal-centering" className="mt-l">
        <span className="bd-content-title">Horizontal centering</span>
      </h3>
      <p>
        Additionally, it also includes an <code>.mx-auto</code> class for horizontally centering fixed-width block level
        content—that is, content that has <code>display: block</code> and a <code>width</code> set—by setting the
        horizontal margins to <code>auto</code>.
      </p>
      <div className="bd-example border">
        <div className="mx-auto p-m bg-primary text-white w-50">Centered element</div>
      </div>
      <div className="bd-clipboard"></div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="mx-auto p-m bg-primary text-white w-50">
	Centered element
</div>`}
          </code>
        </pre>
      </div>
      <h3 id="negative-margin" className="mt-l">
        <span className="bd-content-title">Negative margin</span>
      </h3>
      <p>
        In CSS, <code>margin</code> properties can utilize negative values (<code>padding</code> cannot). As of 4.2,
        we’ve added negative margin utilities for every non-zero integer size listed above (e.g., <code>1</code>,{' '}
        <code>2</code>, <code>3</code>, <code>4</code>, <code>5</code>). These utilities are ideal for customizing grid
        column gutters across breakpoints.
      </p>
      <p>
        The syntax is nearly the same as the default, positive margin utilities, but with the addition of <code>n</code>{' '}
        before the requested size. Here’s an example class that’s the opposite of <code>.mt-1</code>:
      </p>
      <div className="bd-clipboard"></div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-scss" data-lang="scss">
            {`.mt-n1 {
  margin-top: -2px !important;
}`}
          </code>
        </pre>
      </div>
      <p>
        Here’s an example of customizing the grid at the medium (<code>md</code>) breakpoint and above. We’ve increased
        the <code>.col</code> padding with <code>.px-md-5</code> and then counteracted that with <code>.mx-md-n5</code>{' '}
        on the parent <code>.row</code>.
      </p>
      <div className="bd-example border">
        <div className="row mx-md-nxl">
          <div className="col px-md-xl">
            <div className="p-m border bg-light">Custom column padding</div>
          </div>
          <div className="col px-md-xl">
            <div className="p-m border bg-light">Custom column padding</div>
          </div>
        </div>
      </div>
      <div className="bd-clipboard"></div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div class="row mx-md-nxl">
  <div class="col px-md-xl"><div class="p-m border bg-light">Custom column padding</div></div>
  <div class="col px-md-xl"><div class="p-m border bg-light">Custom column padding</div></div>
</div>`}
          </code>
        </pre>
      </div>
    </main>
  );
};

const infoDescription = {
  mode: 'page',
  name: 'Spacing',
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
  title: 'CssFramework/Utilities/Spacing',
  parameters: {
    ...Decorator(Primary, <Spacing />, PRIMARY_STORY, examplesJson, infoDescription, {}),
  },
};
