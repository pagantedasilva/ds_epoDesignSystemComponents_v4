import React from 'react';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs';
export default {
  title: 'CssFramework/Content',
  parameters: {
    docs: {
      page: () => (
        <div className="">
          <style>
            {`
                        .bd-example-border-utils [class^="border"] {
                            display: inline-block;
                            width: 50px;
                            height: 50px;
                            margin: 2px;
                            background-color: #f5f5f5;
                        }
                        `}
          </style>
          <Typography />
        </div>
      ),
    },
  },
};
export const Typography = () => {
  return (
    <main role="main" className="p-m w-lg-16-24 mx-auto">
      <style>
        {`
            .bd-example-border-utils [class^="border"] {
                display: inline-block;
                width: 50px;
                height: 50px;
                margin: 2px;
                background-color: #f9f9f9;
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
        Typography
      </h1>
      <hr />
      <p className="bd-lead">
        Documentation and examples for typography, including global settings, headings, body text, lists, and more.
      </p>

      <h2 id="headings">
        <span className="bd-content-title">Headings</span>
      </h2>
      <p>
        All HTML headings, <code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code>, are available. As also
        heading-classes (.h1 to .h6), which can be used to apply the heading styles to any tag.
      </p>
      <div className="bd-example border d-inline-flex w-100">
        <div className="mr-xl">
          <h1>h1 Heading 1</h1>
          <h2>h2 Heading 2</h2>
          <h3>h3 Heading 3</h3>
          <h4>h4 Heading 4</h4>
          <h5>h5 Heading 5</h5>
          <h6>h6 Heading 6</h6>
        </div>
        <div className="font-ansera mr-xl">
          <h1>h1 Heading 1</h1>
          <h2>h2 Heading 2</h2>
          <h3>h3 Heading 3</h3>
          <h4>h4 Heading 4</h4>
          <h5>h5 Heading 5</h5>
          <h6>h6 Heading 6</h6>
        </div>
        <div>
          <h1 className="h1">.h1 Heading 1</h1>
          <h2 className="h2">.h2 Heading 2</h2>
          <h3 className="h3">.h3 Heading 3</h3>
          <h4 className="h4">.h4 Heading 4</h4>
          <h5 className="h5">.h5 Heading 5</h5>
          <h6 className="h6">.h6 Heading 6</h6>
        </div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma d-inline-flex w-100">
          <code className="language-html mr-l" data-lang="html">
            {`<h1>h1 Heading 1</h1>
<h2>h2 Heading 2</h2>
<h3>h3 Heading 3</h3>
<h4>h4 Heading 4</h4>
<h5>h5 Heading 5</h5>
<h6>h6 Heading 6</h6>`}
          </code>
          <code className="language-html mr-l" data-lang="html">
            {`<div class="font-ansera">
<h1>h1 Heading 1</h1>
<h2>h2 Heading 2</h2>
<h3>h3 Heading 3</h3>
<h4>h4 Heading 4</h4>
<h5>h5 Heading 5</h5>
<h6>h6 Heading 6</h6>
</div>`}
          </code>
          <code className="language-html" data-lang="html">
            {`<h1 class="h1">.h1 Heading 1</h1>
<h2 class="h2">.h2 Heading 2</h2>
<h3 class="h3">.h3 Heading 3</h3>
<h4 class="h4">.h4 Heading 4</h4>
<h5 class="h5">.h5 Heading 5</h5>
<h6 class="h6">.h6 Heading 6</h6>`}
          </code>
        </pre>
      </div>
      <p>
        <code>.h1</code> through <code>.h6</code> classes are apply the "--epods--font-base" as font-family. Use these
        CSS-classes when e.g. the "visual" figma h-style does not match to the correctly semantic "markup" structure or
        if you need to apply a heading style to another associated HTML element to provide a semantically correct markup
        structure.
      </p>
      <div className="bd-example border">
        <h2 className="h1">h2.h1 Visual heading 1 for a h2</h2>
        <h3 className="h2">h3.h2 Visual heading 2 for a h3</h3>
        <p className="h3">
          p.h3 Visual heading 3 for a paragraph <span className="font-ansera">font-ansera</span> and{' '}
          <span className="font-serif">font-serif</span>
        </p>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<h2 className="h1">h2.h1 Visual heading 1 for a h2</h2>
<h3 className="h2">h3.h2 Visual heading 2 for a h3</h3>
<p className="h3">p.h3 Visual heading 3 for a paragraph 
<span className="font-ansera">font-ansera</span> 
and <span className="font-serif">font-serif</span></p>`}
          </code>
        </pre>
      </div>
      <h3 id="customizing-headings">
        <span className="bd-content-title">Customizing headings</span>
      </h3>
      <p>Use the included utility classes to create a small secondary heading text.</p>
      <div className="bd-example border">
        <h3>
          A h3 heading <small className="text-muted">with faded secondary text</small>
        </h3>
        <h3 className="h3">
          A .h3 heading <small className="text-muted">with faded secondary text</small>
        </h3>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<h3>
  A h3 heading <small class="text-muted">with faded secondary text</small>
</h3>
<h3 class="h3">
A h3 heading <small class="text-muted">with faded secondary text</small>
</h3>`}
          </code>
        </pre>
      </div>
      <h2 id="display-headings">
        <span className="bd-content-title">Display headings</span>
      </h2>
      <p>
        Traditional heading elements are designed to work best in the meat of your page content. When you need a heading
        to stand out, consider using a <strong>display heading</strong>—a larger, slightly more opinionated heading
        style. Keep in mind these headings are not responsive by default, but it’s possible to enable{' '}
        <a href="#responsive-font-sizes">responsive font sizes</a>.
      </p>
      <div className="bd-example bd-example-type">
        <table className="table table-bordered table-striped w-100">
          <tbody>
            <tr>
              <td>
                <span className="display-1">Display 1</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="display-2">Display 2</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="display-3">Display 3</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="display-4">Display 4</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
      <h2 id="lead">
        <span className="bd-content-title">Lead</span>
      </h2>
      <p>
        Make a paragraph stand out by adding <code>.lead</code>.
      </p>
      <div className="bd-example border">
        <p className="lead">This is a lead paragraph. It stands out from regular paragraphs.</p>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {' '}
          </code>
        </pre>
      </div>
      <h2 id="inline-text-elements">
        <span className="bd-content-title">Inline text elements</span>
      </h2>
      <p>Styling for common inline HTML5 elements.</p>
      <div className="bd-example border">
        <p>
          You can use the mark tag to <mark>highlight</mark> text.
        </p>
        <p>
          <del>This line of text is meant to be treated as deleted text.</del>
        </p>
        <p>
          <s>This line of text is meant to be treated as no longer accurate.</s>
        </p>
        <p>
          <ins>This line of text is meant to be treated as an addition to the document.</ins>
        </p>
        <p>
          <u>This line of text will render as underlined</u>
        </p>
        <p>
          <small>This line of text is meant to be treated as fine print.</small>
        </p>
        <p>
          <strong>This line rendered as bold text.</strong>
        </p>
        <p>
          <em>This line rendered as italicized text.</em>
        </p>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
      <p>
        <code>.mark</code> and <code>.small</code> classes are also available to apply the same styles as{' '}
        <code>&lt;mark&gt;</code> and <code>&lt;small&gt;</code> while avoiding any unwanted semantic implications that
        the tags would bring.
      </p>
      <p>
        While not shown above, feel free to use <code>&lt;b&gt;</code> and <code>&lt;i&gt;</code> in HTML5.{' '}
        <code>&lt;b&gt;</code> is meant to highlight words or phrases without conveying additional importance while{' '}
        <code>&lt;i&gt;</code> is mostly for voice, technical terms, etc.
      </p>
      <h2 id="text-utilities">
        <span className="bd-content-title">Text utilities</span>
      </h2>
      <p>
        Change text alignment, transform, style, weight, and color with our{' '}
        <a href="/docs/4.6/utilities/text/">text utilities</a> and{' '}
        <a href="/docs/4.6/utilities/colors/">color utilities</a>.
      </p>
      <h2 id="abbreviations">
        <span className="bd-content-title">Abbreviations</span>
      </h2>
      <p>
        Stylized implementation of HTML’s <code>&lt;abbr&gt;</code> element for abbreviations and acronyms to show the
        expanded version on hover. Abbreviations have a default underline and gain a help cursor to provide additional
        context on hover and to users of assistive technologies.
      </p>
      <p>
        Add <code>.initialism</code> to an abbreviation for a slightly smaller font-size.
      </p>
      <div className="bd-example border">
        <p>
          <abbr title="attribute">attr</abbr>
        </p>
        <p>
          <abbr title="HyperText Markup Language" className="initialism">
            HTML
          </abbr>
        </p>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
      <h2 id="blockquotes">
        <span className="bd-content-title">Blockquotes</span>
      </h2>
      <p>
        For quoting blocks of content from another source within your document. Wrap{' '}
        <code>&lt;blockquote className="blockquote"&gt;</code> around any{' '}
        <abbr title="HyperText Markup Language">HTML</abbr> as the quote.
      </p>
      <div className="bd-example border">
        <blockquote className="blockquote">
          <p className="mb-0">A well-known quote, contained in a blockquote element.</p>
        </blockquote>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
      <h3 id="naming-a-source">
        <span className="bd-content-title">Naming a source</span>
      </h3>
      <p>
        Add a <code>&lt;footer className="blockquote-footer"&gt;</code> for identifying the source. Wrap the name of the
        source work in <code>&lt;cite&gt;</code>.
      </p>
      <div className="bd-example border">
        <blockquote className="blockquote">
          <p className="mb-0">A well-known quote, contained in a blockquote element.</p>
          <footer className="blockquote-footer">
            Someone famous in <cite title="Source Title">Source Title</cite>
          </footer>
        </blockquote>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
      <h3 id="alignment">
        <span className="bd-content-title">Alignment</span>
      </h3>
      <p>Use text utilities as needed to change the alignment of your blockquote.</p>
      <div className="bd-example border">
        <blockquote className="blockquote text-center">
          <p className="mb-0">&gt;A well-known quote, contained in a blockquote element.</p>
          <footer className="blockquote-footer">
            Someone famous in <cite title="Source Title">Source Title</cite>
          </footer>
        </blockquote>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
      <div className="bd-example border">
        <blockquote className="blockquote text-right">
          <p className="mb-0">A well-known quote, contained in a blockquote element.</p>
          <footer className="blockquote-footer">
            Someone famous in <cite title="Source Title">Source Title</cite>
          </footer>
        </blockquote>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
      <h2 id="lists">
        <span className="bd-content-title">Lists</span>
      </h2>
      <h3 id="unstyled">
        <span className="bd-content-title">Unstyled</span>
      </h3>
      <p>
        Remove the default <code>list-style</code> and left margin on list items (immediate children only).{' '}
        <strong>This only applies to immediate children list items</strong>, meaning you will need to add the class for
        any nested lists as well.
      </p>
      <div className="bd-example border">
        <ul className="list-unstyled">
          <li>This is a list.</li>
          <li>It appears completely unstyled.</li>
          <li>Structurally, it's still a list.</li>
          <li>However, this style only applies to immediate child elements.</li>
          <li>
            Nested lists:
            <ul>
              <li>are unaffected by this style</li>
              <li>will still show a bullet</li>
              <li>and have appropriate left margin</li>
            </ul>
          </li>
          <li>This may still come in handy in some situations.</li>
        </ul>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
      <h3 id="inline">
        <span className="bd-content-title">Inline</span>
      </h3>
      <p>
        Remove a list’s bullets and apply some light <code>margin</code> with a combination of two classes,{' '}
        <code>.list-inline</code> and <code>.list-inline-item</code>.
      </p>
      <div className="bd-example border">
        <ul className="list-inline">
          <li className="list-inline-item">This is a list item.</li>
          <li className="list-inline-item">And another one.</li>
          <li className="list-inline-item">But they're displayed inline.</li>
        </ul>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
      <h3 id="description-list-alignment">
        <span className="bd-content-title">Description list alignment</span>
      </h3>
      <p>
        Align terms and descriptions horizontally by using our grid system’s predefined classes (or semantic mixins).
        For longer terms, you can optionally add a <code>.text-truncate</code> class to truncate the text with an
        ellipsis.
      </p>
      <div className="bd-example border">
        <dl className="row">
          <dt className="col-sm-3">Description lists</dt>
          <dd className="col-sm-9">A description list is perfect for defining terms.</dd>

          <dt className="col-sm-3">Term</dt>
          <dd className="col-sm-9">
            <p>Definition for the term.</p>
            <p>And some more placeholder definition text.</p>
          </dd>

          <dt className="col-sm-3">Another term</dt>
          <dd className="col-sm-9">This definition is short, so no extra paragraphs or anything.</dd>

          <dt className="col-sm-3 text-truncate">Truncated term is truncated</dt>
          <dd className="col-sm-9">This can be useful when space is tight. Adds an ellipsis at the end.</dd>

          <dt className="col-sm-3">Nesting</dt>
          <dd className="col-sm-9">
            <dl className="row">
              <dt className="col-sm-4">Nested definition list</dt>
              <dd className="col-sm-8">
                I heard you like definition lists. Let me put a definition list inside your definition list.
              </dd>
            </dl>
          </dd>
        </dl>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html"></code>
        </pre>
      </div>
    </main>
  );
};
