import React from 'react';

export default {
  title: 'CssFramework/Layout',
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
          <Overview />
        </div>
      ),
    },
  },
};

export const Overview = () => {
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
        Overview
      </h1>
      <hr />
      <p className="py-s mt-s mb-l">
        <b>
          Components and options for laying out your project, including wrapping containers, a powerful grid system, a
          flexible media object, and responsive utility classes.
        </b>
      </p>
      <h2 id="containers">Containers</h2>
      <hr />
      <p>
        Containers are the most basic layout element in the CSS-Framework and are{' '}
        <strong>required when using our default grid system</strong>. Choose from a responsive, fixed-width container
        (meaning its <code className="highlighter-rouge">margin</code> changes at each breakpoint folowing the table
        below) or fluid-width (meaning it’s <code className="highlighter-rouge">100%</code> wide all the time). Margins
        are the space between content and the left and right edges of the screen. Margin widths are defined as fixed
        values at each breakpoint range.
      </p>
      <p>
        <img
          alt="grid-schema"
          className=" d-block mx-auto"
          src="https://batavia.internal.epo.org/designsystemmaster/sites/default/files/2020-01/grid01.png"
        />
      </p>
      <p>
        While containers <em>can</em> be nested, most layouts do not require a nested container.
      </p>
      <p>
        Since fluid containers <b>defined in media-queries</b> have the{' '}
        <code className="highlighter-rouge">!important</code> declaraton, there is a limitation for setting
        fixed-container for bigger viewports after setting a fluid-container from media-query.
      </p>
      <table className="table table-bordered table-striped w-100">
        <thead>
          <tr>
            <th scope="col">Breakpoint</th>
            <th scope="col">Viewport range</th>
            <th scope="col">Columns</th>
            <th scope="col">Margin-width</th>
            <th scope="col">Gutter</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span>XS</span>
            </td>
            <td>
              <span>&nbsp;&lt;414 px</span>
            </td>
            <td>
              <span>4</span>
            </td>
            <td>
              <span>0 px</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>SM</span>
            </td>
            <td>
              <span>≥414 px &lt;768 px</span>
            </td>
            <td>
              <span>4</span>
            </td>
            <td>
              <span>0 px</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>MD</span>
            </td>
            <td>
              <span>≥768 px &lt;960 px</span>
            </td>
            <td>
              <span>12</span>
            </td>
            <td>
              <span>12 px</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>LG</span>
            </td>
            <td>
              <span>≥960 px &lt;1280 px</span>
            </td>
            <td>
              <span>12</span>
            </td>
            <td>
              <span>12 px</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>XL</span>
            </td>
            <td>
              <span>≥1280 px &lt;1600 px</span>
            </td>
            <td>
              <span>12</span>
            </td>
            <td>
              <span>12 px</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>XL2</span>
            </td>
            <td>
              <span>≥1600 px &lt;1921 px</span>
            </td>
            <td>
              <span>24</span>
            </td>
            <td>
              <span>12 px</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>XXL</span>
            </td>
            <td>
              <span>&gt;1921 px &lt;2560 px</span>
            </td>
            <td>
              <span>24</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>XXXL</span>
            </td>
            <td>
              <span>≥2600 px &lt;5120 px</span>
            </td>
            <td>
              <span>48</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>XXXL2</span>
            </td>
            <td>
              <span>≥5120 px</span>
            </td>
            <td>
              <span>48</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
            <td>
              <span>24 px</span>
            </td>
          </tr>
        </tbody>
      </table>
      <h3 id="Container fluid" className="mt-l mb-xs">
        <span className="bd-content-title">Container fluid</span>
      </h3>
      <div className="bd-example bd-example-border-utils px-0">
        <div className="container-fluid ">
          <div className="row ">
            <div className="col bg-primary text-white py-s border">Column 1</div>
            <div className="col bg-primary text-white py-s border">Column 2</div>
            <div className="col bg-primary text-white py-s border">Column 3</div>
          </div>
        </div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="container-fluid ">
    <div className="row ">
        <div className="col bg-primary text-white py-s border">Column 1</div>
        <div className="col bg-primary text-white py-s border">Column 2</div>
        <div className="col bg-primary text-white py-s border">Column 3</div>
    </div>
</div>`}
          </code>
        </pre>
      </div>

      <h3 id="Container" className="mt-l mb-xs">
        <span className="bd-content-title">Container</span>
      </h3>
      <p>
        The default <code className="highlighter-rouge">.container</code> class is a responsive, meaning its margins
        changes at each breakpoint.
      </p>
      <div className="bd-example bd-example-border-utils px-0">
        <div className="container ">
          <div className="row ">
            <div className="col bg-primary text-white py-s border">Column 1</div>
            <div className="col bg-primary text-white py-s border">Column 2</div>
            <div className="col bg-primary text-white py-s border">Column 3</div>
          </div>
        </div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="container ">
    <div className="row ">
        <div className="col bg-primary text-white py-s border">Column 1</div>
        <div className="col bg-primary text-white py-s border">Column 2</div>
        <div className="col bg-primary text-white py-s border">Column 3</div>
    </div>
</div>`}
          </code>
        </pre>
      </div>

      <h3 id="mixed-containers" className="mt-l mb-xs">
        <span className="bd-content-title">Mixed containers</span>
      </h3>
      <p>
        As commented above, it is not possible to add a container-xxl, since there is a fuild-container from
        media-query: <code className="highlighter-rouge">.container-xl-fluid</code>
      </p>
      <div className="bd-example bd-example-border-utils px-0">
        <div className="container-fluid container-md container-xl-fluid ">
          <div className="row ">
            <div className="col bg-primary text-white py-s border">Column 1</div>
            <div className="col bg-primary text-white py-s border">Column 2</div>
            <div className="col bg-primary text-white py-s border">Column 3</div>
          </div>
        </div>
      </div>
      <div className="highlight border-bottom border-left border-right">
        <pre className="chroma">
          <code className="language-html" data-lang="html">
            {`<div className="container-fluid container-md container-xl-fluid ">
    <div className="row ">
        <div className="col bg-primary text-white py-s border">Column 1</div>
        <div className="col bg-primary text-white py-s border">Column 2</div>
        <div className="col bg-primary text-white py-s border">Column 3</div>
    </div>
</div>`}
          </code>
        </pre>
      </div>
    </main>
  );
};
