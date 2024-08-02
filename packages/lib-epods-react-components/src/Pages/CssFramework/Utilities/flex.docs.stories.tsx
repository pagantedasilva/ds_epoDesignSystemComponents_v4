import React from 'react';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

export const Flex = () => {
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
        Flex
      </h1>
      <hr />

      <p className="bd-lead">
        Quickly manage the layout, alignment, and sizing of grid columns, navigation, components, and more with a full
        suite of responsive flexbox utilities. For more complex implementations, custom CSS may be necessary.
      </p>

      <h2 id="enable-flex-behaviors" className="mt-xl">
        <span className="bd-content-title">Enable flex behaviors</span>
      </h2>
      <p>
        Apply <code className="highlighter-rouge">display</code> utilities to create a flexbox container and transform{' '}
        <strong>direct children elements</strong> into flex items. Flex containers and items are able to be modified
        further with additional flex properties.
      </p>
      <hr />
      <div className="bd-example border">
        <div className="d-flex p-s bg-primary text-body-inverted ">I'm a flexbox container!</div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div class="d-flex p-s bg-primary text-body-inverted ">I'm a flexbox container!</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border">
        <div className="d-inline-flex p-s bg-primary text-body-inverted">I'm an inline flexbox container!</div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div class="d-inline-flex p-s bg-primary text-body-inverted">I'm an inline flexbox container!</div>`}
          </code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code>.d-flex</code> and <code>.d-inline-flex</code>.
      </p>
      <ul>
        <li>
          <code>.d-flex</code>
        </li>
        <li>
          <code>.d-inline-flex</code>
        </li>
        <li>
          <code>.d-{`{viewport}`}-flex</code>
        </li>
        <li>
          <code>.d-{`{viewport}`}-inline-flex</code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>

      <h2 id="direction" className="mt-xl">
        <span className="bd-content-title">Direction</span>
      </h2>
      <p>
        Set the direction of flex items in a flex container with direction utilities. In most cases you can omit the
        horizontal class here as the browser default is <code className="highlighter-rouge">row</code>. However, you may
        encounter situations where you needed to explicitly set this value (like responsive layouts).
      </p>
      <hr />
      <p>
        Use <code className="highlighter-rouge">.flex-row</code> to set a horizontal direction (the browser default), or{' '}
        <code className="highlighter-rouge">.flex-row-reverse</code> to start the horizontal direction from the opposite
        side.
      </p>
      <div className="bd-example border">
        <div className="d-flex flex-row bg-secondary mb-m">
          <div className="p-s bg-primary text-body-inverted">Flex item 1</div>
          <div className="p-s bg-primary text-body-inverted">Flex item 2</div>
          <div className="p-s bg-primary text-body-inverted">Flex item 3</div>
        </div>
        <div className="d-flex flex-row-reverse bg-secondary">
          <div className="p-s bg-primary text-body-inverted">Flex item 1</div>
          <div className="p-s bg-primary text-body-inverted">Flex item 2</div>
          <div className="p-s bg-primary text-body-inverted">Flex item 3</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div class="d-flex flex-row bg-secondary mb-m">
  <div class="p-s bg-primary text-body-inverted">Flex item 1</div>
  <div class="p-s bg-primary text-body-inverted">Flex item 2</div>
  <div class="p-s bg-primary text-body-inverted">Flex item 3</div>
</div>
<div class="d-flex flex-row-reverse bg-secondary">
  <div class="p-s bg-primary text-body-inverted">Flex item 1</div>
  <div class="p-s bg-primary text-body-inverted">Flex item 2</div>
  <div class="p-s bg-primary text-body-inverted">Flex item 3</div>
</div>`}
          </code>
        </pre>
      </div>
      <p>
        Use <code className="highlighter-rouge">.flex-column</code> to set a vertical direction, or{' '}
        <code className="highlighter-rouge">.flex-column-reverse</code> to start the vertical direction from the
        opposite side.
      </p>
      <div className="bd-example border">
        <div className="d-flex flex-column bg-secondary mb-m">
          <div className="p-s bg-primary text-body-inverted">Flex item 1</div>
          <div className="p-s bg-primary text-body-inverted">Flex item 2</div>
          <div className="p-s bg-primary text-body-inverted">Flex item 3</div>
        </div>
        <div className="d-flex flex-column-reverse bg-secondary">
          <div className="p-s bg-primary text-body-inverted">Flex item 1</div>
          <div className="p-s bg-primary text-body-inverted">Flex item 2</div>
          <div className="p-s bg-primary text-body-inverted">Flex item 3</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div class="d-flex flex-column bg-secondary mb-m">
  <div class="p-s bg-primary text-body-inverted">Flex item 1</div>
  <div class="p-s bg-primary text-body-inverted">Flex item 2</div>
  <div class="p-s bg-primary text-body-inverted">Flex item 3</div>
</div>
<div class="d-flex flex-column-reverse bg-secondary">
  <div class="p-s bg-primary text-body-inverted">Flex item 1</div>
  <div class="p-s bg-primary text-body-inverted">Flex item 2</div>
  <div class="p-s bg-primary text-body-inverted">Flex item 3</div>
</div>`}
          </code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code className="highlighter-rouge">flex-direction</code>.
      </p>
      <ul>
        <li>
          <code>.flex-row</code>
        </li>
        <li>
          <code>.flex-row-reverse</code>
        </li>
        <li>
          <code>.flex-column</code>
        </li>
        <li>
          <code>.flex-column-reverse</code>
        </li>
        <li>
          <code>.flex-{`{viewport}`}-row</code>
        </li>
        <li>
          <code>.flex-{`{viewport}`}-row-reverse</code>
        </li>
        <li>
          <code>.flex-{`{viewport}`}-column</code>
        </li>
        <li>
          <code>.flex-{`{viewport}`}-column-reverse</code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>

      <h2 id="justify-content" className="mt-xl">
        <span className="bd-content-title">Justify content</span>
      </h2>
      <p>
        Use <code className="highlighter-rouge">justify-content</code> utilities on flexbox containers to change the
        alignment of flex items on the main axis (the x-axis to start, y-axis if{' '}
        <code className="highlighter-rouge">flex-direction: column</code>). Choose from{' '}
        <code className="highlighter-rouge">start</code> (browser default),{' '}
        <code className="highlighter-rouge">end</code>, <code className="highlighter-rouge">center</code>,{' '}
        <code className="highlighter-rouge">between</code>, or <code className="highlighter-rouge">around</code>.
      </p>
      <hr />
      <div className="bd-example border">
        <div className="d-flex justify-content-start bg-secondary mb-m">
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex justify-content-end bg-secondary mb-m">
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex justify-content-center bg-secondary mb-m">
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex justify-content-between bg-secondary mb-m">
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex justify-content-around bg-secondary">
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div class="d-flex justify-content-start">...</div>
<div class="d-flex justify-content-end">...</div>
<div class="d-flex justify-content-center">...</div>
<div class="d-flex justify-content-between">...</div>
<div class="d-flex justify-content-around">...</div>`}
          </code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code className="highlighter-rouge">justify-content</code>.
      </p>
      <ul>
        <li>
          <code>.justify-content-start</code>
        </li>
        <li>
          <code>.justify-content-end</code>
        </li>
        <li>
          <code>.justify-content-center</code>
        </li>
        <li>
          <code>.justify-content-between</code>
        </li>
        <li>
          <code>.justify-content-around</code>
        </li>
        <li>
          <code>.justify-content-{`{viewport}`}-start</code>
        </li>
        <li>
          <code>.justify-content-{`{viewport}`}-end</code>
        </li>
        <li>
          <code>.justify-content-{`{viewport}`}-center</code>
        </li>
        <li>
          <code>.justify-content-{`{viewport}`}-between</code>
        </li>
        <li>
          <code>.justify-content-{`{viewport}`}-around</code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>

      <h2 id="align-items" className="mt-xl">
        <span className="bd-content-title">Align items</span>
      </h2>
      <p>
        Use <code className="highlighter-rouge">align-items</code> utilities on flexbox containers to change the
        alignment of flex items on the cross axis (the y-axis to start, x-axis if{' '}
        <code className="highlighter-rouge">flex-direction: column</code>). Choose from{' '}
        <code className="highlighter-rouge">start</code>, <code className="highlighter-rouge">end</code>,{' '}
        <code className="highlighter-rouge">center</code>, <code className="highlighter-rouge">baseline</code>, or{' '}
        <code className="highlighter-rouge">stretch</code> (browser default).
      </p>
      <hr />
      <div className="bd-example border">
        <div className="d-flex align-items-start bg-secondary mb-m" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex align-items-end bg-secondary mb-m" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex align-items-center bg-secondary mb-m" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex align-items-baseline bg-secondary mb-m" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex align-items-stretch bg-secondary" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div class="d-flex align-items-start">...</div>
<div class="d-flex align-items-end">...</div>
<div class="d-flex align-items-center">...</div>
<div class="d-flex align-items-baseline">...</div>
<div class="d-flex align-items-stretch">...</div>`}
          </code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code className="highlighter-rouge">align-items</code>.
      </p>
      <ul>
        <li>
          <code>.align-items-start</code>
        </li>
        <li>
          <code>.align-items-end</code>
        </li>
        <li>
          <code>.align-items-center</code>
        </li>
        <li>
          <code>.align-items-baseline</code>
        </li>
        <li>
          <code>.align-items-stretch</code>
        </li>
        <li>
          <code>.align-items-{`{viewport}`}-start</code>
        </li>
        <li>
          <code>.align-items-{`{viewport}`}-end</code>
        </li>
        <li>
          <code>.align-items-{`{viewport}`}-center</code>
        </li>
        <li>
          <code>.align-items-{`{viewport}`}-baseline</code>
        </li>
        <li>
          <code>.align-items-{`{viewport}`}-stretch</code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>

      <h2 id="align-self" className="mt-xl">
        <span className="bd-content-title">Align self</span>
      </h2>
      <p>
        Use <code className="highlighter-rouge">align-self</code> utilities on flexbox items to individually change
        their alignment on the cross axis (the y-axis to start, x-axis if{' '}
        <code className="highlighter-rouge">flex-direction: column</code>). Choose from the same options as{' '}
        <code className="highlighter-rouge">align-items</code>: <code className="highlighter-rouge">start</code>,{' '}
        <code className="highlighter-rouge">end</code>, <code className="highlighter-rouge">center</code>,{' '}
        <code className="highlighter-rouge">baseline</code>, or <code className="highlighter-rouge">stretch</code>{' '}
        (browser default).
      </p>
      <hr />
      <div className="bd-example border">
        <div className="d-flex bg-secondary mb-m" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="align-self-start p-s bg-primary text-body-inverted">Aligned flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex bg-secondary mb-m" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="align-self-end p-s bg-primary text-body-inverted">Aligned flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex bg-secondary mb-m" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="align-self-center p-s bg-primary text-body-inverted">Aligned flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex bg-secondary mb-m" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="align-self-baseline p-s bg-primary text-body-inverted">Aligned flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
        <div className="d-flex bg-secondary" style={{ height: '100px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="align-self-stretch p-s bg-primary text-body-inverted">Aligned flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div class="align-self-start">Aligned flex item</div>
<div class="align-self-end">Aligned flex item</div>
<div class="align-self-center">Aligned flex item</div>
<div class="align-self-baseline">Aligned flex item</div>
<div class="align-self-stretch">Aligned flex item</div>`}
          </code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code className="highlighter-rouge">align-self</code>.
      </p>
      <ul>
        <li>
          <code>.align-self-start</code>
        </li>
        <li>
          <code>.align-self-end</code>
        </li>
        <li>
          <code>.align-self-center</code>
        </li>
        <li>
          <code>.align-self-baseline</code>
        </li>
        <li>
          <code>.align-self-stretch</code>
        </li>
        <li>
          <code>.align-self-{`{viewport}`}-start</code>
        </li>
        <li>
          <code>.align-self-{`{viewport}`}-end</code>
        </li>
        <li>
          <code>.align-self-{`{viewport}`}-center</code>
        </li>
        <li>
          <code>.align-self-{`{viewport}`}-baseline</code>
        </li>
        <li>
          <code>.align-self-{`{viewport}`}-stretch</code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>

      <h2 id="fill" className="mt-xl">
        <span className="bd-content-title">Fill</span>
      </h2>
      <p>
        Use the <code className="highlighter-rouge">.flex-fill</code> class on a series of sibling elements to force
        them into widths equal to their content (or equal widths if their content does not surpass their border-boxes)
        while taking up all available horizontal space.
      </p>
      <hr />
      <div className="bd-example border">
        <div className="d-flex bg-secondary">
          <div className="p-s flex-fill bg-primary text-body-inverted">Flex item with a lot of content</div>
          <div className="p-s flex-fill bg-primary text-body-inverted">Flex item</div>
          <div className="p-s flex-fill bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div class="d-flex bd-highlight">
  <div class="p-2 flex-fill bd-highlight">Flex item with a lot of content</div>
  <div class="p-2 flex-fill bd-highlight">Flex item</div>
  <div class="p-2 flex-fill bd-highlight">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code className="highlighter-rouge">flex-fill</code>.
      </p>
      <ul>
        <li>
          <code>.flex-fill</code>
        </li>
        <li>
          <code>.flex-{`{viewport}`}-fill</code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>

      <h2 id="grow-and-shrink" className="mt-xl">
        <span className="bd-content-title">Grow and shrink</span>
      </h2>
      <p>
        Use <code className="highlighter-rouge">.flex-grow-*</code> utilities to toggle a flex item’s ability to grow to
        fill available space. In the example below, the <code className="highlighter-rouge">.flex-grow-1</code> elements
        uses all available space it can, while allowing the remaining two flex items their necessary space.
      </p>
      <hr />
      <div className="bd-example border">
        <div className="d-flex bg-secondary">
          <div className="p-s flex-grow-1 bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Third flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex bg-secondary">
	<div className="p-s flex-grow-1 bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Third flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <p>
        Use <code className="highlighter-rouge">.flex-shrink-*</code> utilities to toggle a flex item’s ability to
        shrink if necessary. In the example below, the second flex item with{' '}
        <code className="highlighter-rouge">.flex-shrink-1</code> is forced to wrap its contents to a new line,
        “shrinking” to allow more space for the previous flex item with{' '}
        <code className="highlighter-rouge">.w-100</code>.
      </p>
      <div className="bd-example border">
        <div className="d-flex bg-secondary">
          <div className="p-s w-100 bg-primary text-body-inverted">Flex item</div>
          <div className="p-s flex-shrink-1 bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex bg-secondary">
	<div className="p-s w-100 gb-primary text-body-inverted">Flex item</div>
	<div className="p-s flex-shrink-1 gb-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code className="highlighter-rouge">flex-grow</code> and{' '}
        <code className="highlighter-rouge">flex-shrink</code>.
      </p>
      <ul>
        <li>
          <code>.flex-{`{grow | shrink}`}-0</code>
        </li>
        <li>
          <code>.flex-{`{grow | shrink}`}-1</code>
        </li>
        <li>
          <code>
            .flex-{`{viewport}`}-{`{grow | shrink}`}-0
          </code>
        </li>
        <li>
          <code>
            .flex-{`{viewport}`}-{`{grow | shrink}`}-1
          </code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>

      <h2 id="auto-margins" className="mt-xl">
        <span className="bd-content-title">Auto margins</span>
      </h2>
      <p>
        Flexbox can do some pretty awesome things when you mix flex alignments with auto margins. Shown below are three
        examples of controlling flex items via auto margins: default (no auto margin), pushing two items to the right (
        <code className="highlighter-rouge">.mr-auto</code>), and pushing two items to the left (
        <code className="highlighter-rouge">.ml-auto</code>).
      </p>
      <hr />
      <p>
        <strong>
          Unfortunately, IE10 and IE11 do not properly support auto margins on flex items whose parent has a non-default{' '}
          <code className="highlighter-rouge">justify-content</code> value.
        </strong>{' '}
        <a href="https://stackoverflow.com/a/37535548">See this StackOverflow answer</a> for more details.
      </p>
      <div className="bd-example border">
        <div className="d-flex bg-secondary mb-m">
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>

        <div className="d-flex bg-secondary mb-m">
          <div className="mr-auto p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>

        <div className="d-flex bg-secondary mb-m">
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="ml-auto p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex bg-secondary mb-m">
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>

<div className="d-flex bg-secondary mb-m">
	<div className="mr-auto p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>

<div className="d-flex bg-secondary mb-m">
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="ml-auto p-s bg-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <h3 id="with-align-items">
        <span className="bd-content-title">With align-items</span>
      </h3>
      <p>
        Vertically move one flex item to the top or bottom of a container by mixing{' '}
        <code className="highlighter-rouge">align-items</code>,{' '}
        <code className="highlighter-rouge">flex-direction: column</code>, and{' '}
        <code className="highlighter-rouge">margin-top: auto</code> or{' '}
        <code className="highlighter-rouge">margin-bottom: auto</code>.
      </p>
      <div className="bd-example border">
        <div className="d-flex align-items-start flex-column bg-secondary mb-m" style={{ height: '200px' }}>
          <div className="mb-auto p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>

        <div className="d-flex align-items-end flex-column bg-secondary mb-m" style={{ height: '200px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="mt-auto p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex align-items-start flex-column bg-secondary mb-m" style={{ height: '200px' }}>
	<div className="mb-auto p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>

<div className="d-flex align-items-end flex-column bg-secondary mb-m" style={{ height: '200px' }}>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="mt-auto p-s bg-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <h2 id="wrap" className="mt-xl">
        <span className="bd-content-title">Wrap</span>
      </h2>
      <p>
        Change how flex items wrap in a flex container. Choose from no wrapping at all (the browser default) with{' '}
        <code className="highlighter-rouge">.flex-nowrap</code>, wrapping with{' '}
        <code className="highlighter-rouge">.flex-wrap</code>, or reverse wrapping with{' '}
        <code className="highlighter-rouge">.flex-wrap-reverse</code>.
      </p>
      <hr />
      <div className="bd-example border">
        <div className="d-flex flex-nowrap bg-secondary" style={{ width: '80px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex flex-nowrap bg-secondary" style={{ width: '80px' }}>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border">
        <div className="d-flex flex-wrap bg-secondary">
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex flex-wrap bg-secondary">
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border">
        <div className="d-flex flex-wrap-reverse bg-secondary">
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex flex-wrap-reverse bg-secondary">
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code className="highlighter-rouge">flex-wrap</code>.
      </p>
      <ul>
        <li>
          <code>.flex-nowrap</code>
        </li>
        <li>
          <code>.flex-wrap</code>
        </li>
        <li>
          <code>.flex-wrap-reverse</code>
        </li>
        <li>
          <code>.flex-{`{viewport}`}-nowrap</code>
        </li>
        <li>
          <code>.flex-{`{viewport}`}-wrap</code>
        </li>
        <li>
          <code>.flex-{`{viewport}`}-wrap-reverse</code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>

      <h2 id="order" className="mt-xl">
        <span className="bd-content-title">Order</span>
      </h2>
      <p>
        Change the <em>visual</em> order of specific flex items with a handful of{' '}
        <code className="highlighter-rouge">order</code> utilities. We only provide options for making an item first or
        last, as well as a reset to use the DOM order. As <code className="highlighter-rouge">order</code> takes any
        integer value (e.g., <code className="highlighter-rouge">5</code>), add custom CSS for any additional values
        needed.
      </p>
      <hr />
      <div className="bd-example border">
        <div className="d-flex flex-nowrap bg-secondary">
          <div className="order-3 p-s bg-primary text-body-inverted">First flex item</div>
          <div className="order-2 p-s bg-primary text-body-inverted">Second flex item</div>
          <div className="order-1 p-s bg-primary text-body-inverted">Third flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex flex-nowrap bg-secondary">
	<div className="order-3 p-s bg-primary text-body-inverted">First flex item</div>
	<div className="order-2 p-s bg-primary text-body-inverted">Second flex item</div>
	<div className="order-1 p-s bg-primary text-body-inverted">Third flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code className="highlighter-rouge">order</code>.
      </p>
      <ul>
        <li>
          <code>.order-0</code>
        </li>
        <li>
          <code>.order-1</code>
        </li>
        <li>
          <code>.order-2</code>
        </li>
        <li>
          <code>.order-3</code>
        </li>
        <li>
          <code>.order-4</code>
        </li>
        <li>
          <code>.order-5</code>
        </li>
        <li>
          <code>.order-6</code>
        </li>
        <li>
          <code>.order-7</code>
        </li>
        <li>
          <code>.order-8</code>
        </li>
        <li>
          <code>.order-9</code>
        </li>
        <li>
          <code>.order-10</code>
        </li>
        <li>
          <code>.order-11</code>
        </li>
        <li>
          <code>.order-12</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-0</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-1</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-2</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-3</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-4</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-5</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-6</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-7</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-8</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-9</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-10</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-11</code>
        </li>
        <li>
          <code>.order-{`{viewport}`}-12</code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>

      <h2 id="align-content" className="mt-xl">
        <span className="bd-content-title">Align content</span>
      </h2>
      <p>
        Use <code className="highlighter-rouge">align-content</code> utilities on flexbox containers to align flex items{' '}
        <em>together</em> on the cross axis. Choose from <code className="highlighter-rouge">start</code> (browser
        default), <code className="highlighter-rouge">end</code>, <code className="highlighter-rouge">center</code>,{' '}
        <code className="highlighter-rouge">between</code>, <code className="highlighter-rouge">around</code>, or{' '}
        <code className="highlighter-rouge">stretch</code>. To demonstrate these utilities, we’ve enforced{' '}
        <code className="highlighter-rouge">flex-wrap: wrap</code> and increased the number of flex items.
      </p>
      <hr />
      <p>
        <strong>Heads up!</strong> This property has no effect on single rows of flex items.
      </p>
      <div className="bd-example border">
        <div className="d-flex align-content-start flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex align-content-start flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border">
        <div className="d-flex align-content-end flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code
            className="language-html"
            data-lang="html"
          >{`<div className="d-flex align-content-end flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>`}</code>
        </pre>
      </div>
      <div className="bd-example border">
        <div className="d-flex align-content-center flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex align-content-center flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border">
        <div className="d-flex align-content-between flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex align-content-between flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border">
        <div className="d-flex align-content-around flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="d-flex align-content-around flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>`}
          </code>
        </pre>
      </div>
      <div className="bd-example border">
        <div className="d-flex align-content-stretch flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
          <div className="p-s bg-primary text-body-inverted">Flex item</div>
        </div>
      </div>

      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code
            className="language-html"
            data-lang="html"
          >{`<div className="d-flex align-content-stretch flex-wrap bd-highlight mb-m" style={{ height: '200px' }}>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
	<div className="p-s bg-primary text-body-inverted">Flex item</div>
</div>`}</code>
        </pre>
      </div>
      <p>
        Responsive variations also exist for <code className="highlighter-rouge">align-content</code>.
      </p>
      <ul>
        <li>
          <code>.align-content-start</code>
        </li>
        <li>
          <code>.align-content-end</code>
        </li>
        <li>
          <code>.align-content-center</code>
        </li>
        <li>
          <code>.align-content-around</code>
        </li>
        <li>
          <code>.align-content-stretch</code>
        </li>
        <li>
          <code>.align-content-{`{viewport}`}-start</code>
        </li>
        <li>
          <code>.align-content-{`{viewport}`}-end</code>
        </li>
        <li>
          <code>.align-content-{`{viewport}`}-center</code>
        </li>
        <li>
          <code>.align-content-{`{viewport}`}-around</code>
        </li>
        <li>
          <code>.align-content-{`{viewport}`}-stretch</code>
        </li>
      </ul>
      <p>
        Where viewport is one of: <code>[ xs | sm | md | lg | xl2 | xxl | xxxl | xxxl2 ]</code>
      </p>
    </main>
  );
};

const infoDescription = {
  mode: 'page',
  name: 'Flex',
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
  title: 'CssFramework/Utilities/Flex',
  parameters: {
    ...Decorator(Primary, <Flex />, PRIMARY_STORY, examplesJson, infoDescription, {}),
  },
};
