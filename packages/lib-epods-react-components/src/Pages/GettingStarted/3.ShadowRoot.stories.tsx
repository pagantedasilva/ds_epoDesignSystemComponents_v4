import React from 'react';
//w-lg-16-24 mx-auto
const Story = () => (
  <div className="p-m mx-auto">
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
    <h2>Micro-frontend Architecture</h2>
    <hr />
    <p>
      <strong>Micro Frontend</strong>&nbsp;is a micro service approach to front end web development. The concept
      of&nbsp;<strong>Micro Frontend</strong>&nbsp;is to think about a web application as a&nbsp;
      <strong>composition of features</strong>&nbsp;owned by different&nbsp;<strong>independent teams</strong>. So every
      team in the&nbsp;company can be truly cross-functional and have an end-to-end autonomous deployment, decreasing
      the time to market for the features to be developed.&nbsp;
    </p>
    <p>
      The micro frontend implementation&nbsp;can vary, but one approach that is widely spread is by using Web
      Components.
    </p>
    <p>&nbsp;</p>
    <h2>Web components</h2>
    <hr />
    <p>
      Web components are low-level browser API that helps us to extend the browser with new components, they provide us
      a standard interface for defining new components. Web components have a standard way of creating components that
      use HTML and DOM API that every other front end framework uses and a common way of receiving and sending data
      using props and events.
    </p>
    <p>
      A more simple definition to Web&nbsp;Components is that it is a&nbsp;technology that lets you create atomic UI
      elements with any tooling you want, and then share it with other projects that use different technology
      stack.&nbsp;
    </p>
    <p id="98ad">Web Components comprises of 3 concepts:</p>
    <ol>
      <li id="a3d6">
        <strong>Custom Elements:</strong>&nbsp;Set of JavaScript APIs that allow you to create your own HTML elements
        and define the way they behave.
      </li>
      <li id="cfe9">
        <strong>Shadow DOM: &nbsp;</strong>A private DOM that is scoped to your component only and capable of isolating
        CSS and JavaScript.
      </li>
      <li id="c8d1">
        <strong>HTML templates:</strong>&nbsp;New HTML tags that allows us to create templates for your components.
      </li>
    </ol>
    <p>&nbsp;</p>
    <h2>DS components inside Web component</h2>
    <hr />
    <p>
      As React doesn't have out-of-the-box support for web components, we will have to write a little more code to wrap
      a standard React component and present it as a native web component.
    </p>
    <p>
      Much like React components, web components also have lifecycle hooks which you can access via callback methods.
      These callback methods fire at different points in the element's lifecycle.
    </p>
    <ul>
      <li>
        <code>connectedCallback</code>: Invoked&nbsp;each time the custom element is appended into a document-connected
        element. This will happen each time the node is moved, and may happen before the element's contents have been
        fully parsed.
      </li>
      <li>
        <code>disconnectedCallback</code>: Invoked each time the custom element is disconnected from the document's DOM.
      </li>
      <li>
        <code>adoptedCallback</code>: Invoked each time the custom element is moved to a new document.
      </li>
      <li>
        <code>attributeChangedCallback</code>: Invoked each time one of the custom element's attributes is added,
        removed, or changed. Which attributes to notice change for is specified in a static get&nbsp;
        <code>observedAttributes</code>&nbsp;method
      </li>
    </ul>
    <p>&nbsp;</p>
    <h2>Create some content examples</h2>
    <hr />
    <p>Later for this tutorial, we will include some components for building the layout.</p>
    <p>Add this file structure:</p>
    <ul>
      <li style={{ listStyle: 'none' }}>
        <b>src</b>
        <ul className="ul-tree">
          <li>
            assets
            <ul className="ul-tree">
              <li>ContentRoot</li>
              <li>WebComponentContent</li>
            </ul>
          </li>
        </ul>
      </li>
    </ul>
    <h4>ContentRoot</h4>
    <div className="highlight scrollable" style={{ height: '300px', overflow: 'auto' }}>
      <pre style={{ overflow: 'unset' }}>
        <code>
          {`import React, { useState } from "react";
import { Button } from "@epo/epods-react-components-alpha/lib/Components/Button";
import { Checkbox } from "@epo/epods-react-components-alpha/lib/Components/Checkbox";
import { Card } from "@epo/epods-react-components-alpha/lib/Components/Card";
import { Tag } from "@epo/epods-react-components-alpha/lib/Components/Tag";
import { Textarea } from "@epo/epods-react-components-alpha/lib/Components/Textarea";
import { Input } from "@epo/epods-react-components-alpha/lib/Components/Input";
import { Link } from "@epo/epods-react-components-alpha/lib/Components/Link";

const DemoInput = () => {
  const [value, setValue] = useState("Default");
  const changeHandler = (e: any) => {
    console.log(e.target.value);
    setValue(e.target.value);
    if (e.target.value) {
    } else {
      alert("value cleared");
    }
  };
  return (
    <div className="">
      <p>
        Lorem ipsum dolor, <Link href={"javascript:void(0)"}>Link text</Link>{" "}
        elit. Lorem ipsum dolor,{" "}
        <Link href={"javascript:void(0)"} iconBefore="open_in_new">
          Link text
        </Link>{" "}
        adipisicing. Sit amet,{" "}
        <Link href={"javascript:void(0)"} iconAfter="open_in_new">
          Link text
        </Link>
        .
      </p>
      <Input
        placeholder="Placeholder"
        clearable
        value={value}
        aria-label="Real label"
        onChange={changeHandler}
        iconBefore="search"
        className="w-8-24"
      />
      <p>
        <b>Value: </b> {value}
      </p>
      <Button onClick={() => setValue("Value changed!")}>
        Change value from external event
      </Button>
    </div>
  );
};

export const ContentRoot = () => {
  const [value, setValue] = useState("Default");
  const changeHandler = (e: any) => {
    console.log(e.target.value);
    setValue(e.target.value);
    if (e.target.value) {
    } else {
      alert("value cleared");
    }
  };
  return (
    <>
      <h1>Outside web-component</h1>
      <div className="d-flex">
        <div className="w-12-24 p-s">
          <Button iconBefore="warning" />
          <Checkbox checked>Testing</Checkbox>

          <Textarea value="Textarea example" />
          <br />
          <DemoInput />
          <br />
          <Tag>asdf</Tag>
        </div>
        <div className="w-12-24 p-s">
          <Card header={"Header"}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore elitmagna aliqua
                ut labore et dolor eiusmod.
              </p>
              <img
                width="250px"
                className="ml-s"
                src="https://picsum.photos/130"
              />
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};
`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h4>ContentWebComponent</h4>
    <div className="highlight scrollable-y" style={{ height: '300px', overflow: 'auto' }}>
      <pre>
        <code style={{ overflow: 'unset' }}>{`import React, { useState } from "react";
import { Button } from "@epo/epods-react-components-alpha/lib/Components/Button";
import { Radio } from "@epo/epods-react-components-alpha/lib/Components/Radio";
import { RadioGroup } from "@epo/epods-react-components-alpha/lib/Components/Radio-group";
import { ThemeSwitcher } from "../ThemeSwitcher";

export const ContentWebComponent = () => {
  const [value, setValue] = useState("1");
  const [darkStatus, setDarkStatus] = useState("theme-undefined");
  return (
    <div
      style={{
        backgroundColor: "var(--epods--color-bg-canvas)",
      }}
      className={\`border rounded p-m mb-l bg \${darkStatus}\`}
    >
      <link rel="stylesheet" href="../dist/assets/material.css" />
      <ThemeSwitcher
        getStatus={(isDark: string) => {
          setDarkStatus(isDark);
        }}
      />
      <h1>Inside web-component</h1>
      <RadioGroup
        value={value}
        onChange={(e: any) => {
          setValue(e.target.value);
        }}
      >
        <Radio value="1" description="Medium description. Medium description. ">
          Medium label. Medium label.
        </Radio>
        <Radio value="2" description="Short Description">
          Long label. Very long label. Very very long label.
        </Radio>
      </RadioGroup>
    </div>
  );
};
`}</code>
      </pre>
    </div>

    <p>&nbsp;</p>
    <h2>Create the Web Component class</h2>
    <hr />
    <p>
      We create a JavaScript file and define a class called TestWebComponent, which extends the generic HTMLElement
      class
    </p>
    <p>Create this file:</p>
    <ul>
      <li style={{ listStyle: 'none' }}>
        <b>src</b>
        <ul className="ul-tree">
          <li>
            webComponents
            <ul className="ul-tree">
              <li>WebComponent.tsx</li>
            </ul>
          </li>
        </ul>
      </li>
    </ul>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`class TestWebComponent extends HTMLElement {
  constructor() {
    // Always call super first in constructor
    super();

    // write element functionality in here

    ...
  }
}`}
        </code>
      </pre>
    </div>
    <p>The constructor will always call super() first so that the correct prototype chain is established.</p>
    <p>&nbsp;</p>
    <h3>Define the functionality of the Web component</h3>
    <hr />
    <p>
      Inside the constructor, we define the functionality that the element will have when an instance of it is
      instantiated. In our case we attach a shadow root to the custom element, use some DOM manipulation to create the
      element's internal shadow DOM structure, which is then attached to the shadow root, attach some CSS to the shadow
      root to style it and render the {`<Example />`} component into the 'root' DOM node.
    </p>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`import React from "react";
import ReactDOM from "react-dom";

import { Provider as StyletronProvider } from "styletron-react";
import { Client as Styletron } from "styletron-engine-atomic";

import {
  Theme,
  BaseProvider,
} from "@epo/epods-react-components-alpha/lib/Themes";
import Example from "../assets/Content.WebComponent";

export class TestWebComponent extends HTMLElement {
  constructor() {
    super();

    // DOM node "root" , everything inside it will be managed by React DOM
    const wrapper = document.createElement("div");
    wrapper.id = "root";

    // Create a shadow root
    let shadow = this.attachShadow({ mode: "open" });

    // Attach the created element to the shadow DOM
    shadow.appendChild(wrapper);
    const styletron = new Styletron({ container: this.shadowRoot as any });

    // Render the React component into the 'root' DOM node
    ReactDOM.render(
      <StyletronProvider value={styletron}>
        <BaseProvider theme={Theme}>
          <Example />
        </BaseProvider>
      </StyletronProvider>,
      wrapper
    );
  }
}
`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h2>Register the custom element</h2>
    <hr />
    <p>
      Inside the same file, we register our custom element on the CustomElementRegistry using the define() method. In
      the parameters we specify the element name (test-web-component), and then the class name (TestWebComponent) that
      defines its functionality.
    </p>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`// Register the element
customElements.define("test-web-component", TestWebComponent);`}
        </code>
      </pre>
    </div>
    <p>Edit the file:</p>
    <ul>
      <li style={{ listStyle: 'none' }}>
        <b>src</b>
        <ul className="ul-tree">
          <li>index.ts</li>
        </ul>
      </li>
    </ul>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`...

ReactDOM.render(
  <React.StrictMode>
    <StyletronProvider value={engine}>
		<BaseProvider theme={Theme}>
			<App />
		</BaseProvider>
	</StyletronProvider>
  </React.StrictMode>,
  document.getElementById('root')
);

// Register the element
customElements.define("test-web-component", TestWebComponent);

...
`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h2>Use the web-component</h2>
    <hr />
    <p>The web component is ready to be used like in the following example:</p>
    <p>Edit the file:</p>
    <ul>
      <li style={{ listStyle: 'none' }}>
        <b>src</b>
        <ul className="ul-tree">
          <li>App.tsx</li>
        </ul>
      </li>
    </ul>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code className="language-javascript hljs " style={{ overflowX: 'auto' }}>
          {`import React, { useState } from "react";
import  '@epo/epods-react-components-alpha/lib/CSS/components.min.css';
import '@epo/epods-react-components-alpha/lib/CSS/typography.min.css';
import { ContentRoot } from "./assets/ContentRoot";

function App() {
  return (
    <div>
          <ContentRoot />
          <test-web-component />
    </div>
  );
}

export default App;
`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h2>Import the CSS within the shadow-root</h2>
    <hr />
    <p>
      Base and Components CSS variables are loaded at the root level. Components based on the PrimeReact library need to
      import plain CSS.
    </p>
    <p>The iconography, the layout system, the CSS utility classes also are imported independently.</p>
    <p>&nbsp;</p>
    <h3>Gulp to get styles locally</h3>
    <hr />
    <h4>Install gulp</h4>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>npm install gulp</code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h4>Create gulpfile.js</h4>
    <ul className="mt-m ml-n-l">
      <li style={{ listStyle: 'none' }}>
        <ul className="ul-tree">
          <li>gulpfile.js</li>
        </ul>
      </li>
    </ul>
    <hr />
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`var gulp = require('gulp');

gulp.task('default', function (done) {
	gulp.src('node_modules/@epo/epods-react-components/lib/CSS/base.min.css').pipe(
		gulp.dest('./src/dist/assets'),
	);
	gulp.src('node_modules/@epo/epods-react-components/lib/CSS/layout.min.css').pipe(
		gulp.dest('./src/dist/assets'),
	);
	gulp.src('node_modules/@epo/epods-react-components/lib/CSS/utilities.min.css').pipe(
		gulp.dest('./src/dist/assets'),
	);
	gulp.src('node_modules/@epo/epods-react-components/lib/CSS/typography.min.css').pipe(
		gulp.dest('./src/dist/assets'),
	);
	gulp.src('node_modules/@epo/epods-react-components/lib/CSS/components.min.css').pipe(
		gulp.dest('./src/dist/assets'),
	);
	done();
});
`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h4>Add gulp scripts into package.json file</h4>
    <ul className="mt-m ml-n-l">
      <li style={{ listStyle: 'none' }}>
        <ul className="ul-tree">
          <li>package.json</li>
        </ul>
      </li>
    </ul>
    <hr />
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`...
"scripts": {
    "gulp": "gulp",
    "start": "gulp && react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
},
...
`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h3>Import styles</h3>
    <ul className="mt-m ml-n-l">
      <li style={{ listStyle: 'none' }}>
        <b>src</b>
        <ul className="ul-tree">
          <li>
            webComponents
            <ul className="ul-tree">
              <li>WebComponent.tsx</li>
            </ul>
          </li>
        </ul>
      </li>
    </ul>
    <hr />
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`...   
ReactDOM.render(
	<StyletronProvider value={styletron}>
	<BaseProvider theme={Theme}>
		<link rel="stylesheet" href="/dist/assets/base.min.css" />
		<link rel="stylesheet" href="/dist/assets/components.min.css" />
		<link rel="stylesheet" href="/dist/assets/typography.min.css" />
		<Example />
	</BaseProvider>
	</StyletronProvider>,
	wrapper
);
...
`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <p className="strong">Add some css utilities used in the examples</p>
    <ul>
      <li>
        <b>layout.min.css:</b> Contains a grid system based on css-flex
      </li>
      <li>
        <b>utilities.min.css:</b> Contains css utility classes like borders, margins, colors...
      </li>
    </ul>
    <hr />
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`<link rel="stylesheet" href="/dist/assets/layout.min.css" />
<link rel="stylesheet" href="/dist/assets/utilities.min.css" />`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h2>Use webpack</h2>
    <hr />
    <div className="alert alert-warning">
      For the moment there is no alternative via <code className="highlighter-rouge">react-app-rewired</code>.
    </div>
    <p>
      For using a custom webpack configuration, remove the <code className="highlighter-rouge">react-scripts</code>{' '}
      dependency.
    </p>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>{`npm un react-scripts`}</code>
      </pre>
    </div>
    <h4>Install webpack.</h4>
    <hr />
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`npm install --save-dev webpack webpack-cli 
npm install --save-dev webpack-dev-server`}
        </code>
      </pre>
    </div>
    <h4>Install webpack plugins and loaders</h4>
    <hr />
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`npm install --save-dev ts-loader babel-loader
npm install --save-dev css-loader style-loader
npm install --save-dev copy-webpack-plugin html-webpack-plugin`}
        </code>
      </pre>
    </div>
    <h4>Create a webpack config file</h4>
    <hr />
    <p>
      Create in the root fonder a file (<code className="highlighter-rouge">webpack.config.js</code>). Add the following
      configuration
    </p>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`var path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
  entry: "./src/index",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "app.bundle.js",
  },
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".json", ".css", ".scss"],
  },
  module: {
    rules: [
      {
        test: /\.(ts|js)x?$/,
        exclude: /node_modules/,
        loader: "babel-loader",
      },
      {
        test: /\.(css|scss)$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.join(__dirname, "public", "index.html"),
    }),
    new CopyPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, "src/dist"),
          to: path.resolve(__dirname, "dist/dist"),
        },
      ],
    }),
  ],
};`}
        </code>
      </pre>
    </div>
    <h4>Update package.json scripts</h4>
    <hr />
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`- "start": "gulp && react-scripts start",
- "build": "react-scripts build",
- "test": "react-scripts test",
- "eject": "react-scripts eject"

+ "start": "gulp && webpack s --config ./webpack.config.js --mode=development",
+ "build": "gulp && webpack --progress --mode=production",
+ "start:prod": "gulp && npm run build && http-server dist -p 9999 -o"`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h2>Install Babel</h2>
    <hr />
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`npm install --save-dev @babel/core @babel/cli @babel/plugin-proposal-class-properties @babel/preset-env @babel/preset-typescript @babel/preset-react`}
        </code>
      </pre>
    </div>
    <h4>Create a babel config</h4>
    <hr />
    <p>
      Create in the root fonder a file (<code className="highlighter-rouge">.babelrc</code>). Add the following
      configuration
    </p>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`{
  "presets": ["@babel/preset-env", "@babel/preset-typescript", "@babel/react"],
  "plugins": ["@babel/plugin-proposal-class-properties"]
}
`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    {/* 		<h2>Considerations for having several web-component declarations</h2>
		<hr />
		<p>TODO: Ask for help to @Florinel</p> */}
  </div>
);

export default {
  title: 'ComponentsLibrary/GettingStarted',
};

export const ShadowRoot = Story.bind({});
