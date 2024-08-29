import React from 'react';

const Story = () => (
  <div className="p-m w-lg-16-24 mx-auto">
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
    <h1>Theming</h1>
    <hr />
    <h2>Importing Dark Theme with gulp</h2>
    <hr />
    <p>
      Add this in <code>gulpfile.js</code>
    </p>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`gulp.src('node_modules/@epo/epods-react-components/lib/CSS/base-dark.min.css').pipe(
	gulp.dest('./src/dist/assets'),
);`}
        </code>
      </pre>
    </div>
    <h2>Create a theme-switcher</h2>
    <hr />
    <p>Create the following component</p>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`export const ThemeSwitcher = ({ getStatus }: any) => {
  const [value, setValue] = useState(false);

  React.useEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      setValue(true);
      getStatus(true);
    }
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        setValue(e.matches ? true : false);
        getStatus(e.matches ? true : false);
      });
  }, []);

  const handleChange = (newStatus: boolean) => {
    setValue(newStatus);
    getStatus(newStatus);
  };

  return (
    <div style={{ width: "400px" }}>
      <Button
        theme="minimal"
        className="bg-transparent"
        iconBefore={value ? "wb_incandescent" : "wb_sunny"}
        onClick={() => {
          handleChange(!value);
        }}
      />
      <link rel="stylesheet" href="/dist/assets/base.min.css" />
      {value && <link rel="stylesheet" href="/dist/assets/base-dark.min.css" />}
      <link rel="stylesheet" href="/dist/assets/components.min.css" />
      <link rel="stylesheet" href="/dist/assets/layout.min.css" />
      <link rel="stylesheet" href="/dist/assets/utilities.min.css" />
      <link rel="stylesheet" href="/dist/assets/typography.min.css" />
    </div>
  );
};`}
        </code>
      </pre>
    </div>

    <h2>Change the imports from the web-component app</h2>
    <hr />
    <p>
      Remove this from <code>src/WebComponent.tsx</code>
    </p>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>
          {`- <link rel="stylesheet" href="dist/assets/base.min.css" />
- <link rel="stylesheet" href="dist/assets/components.min.css" />
- <link rel="stylesheet" href="dist/assets/typography.min.css" />`}
        </code>
      </pre>
    </div>
    <p>
      Then add the <code>ThemeSwitcher</code> component in <code>src/Example.tsx</code>
    </p>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code style={{ overflowX: 'auto' }}>{`import React, { useState } from "react";
import { Radio } from "@epo/epods-react-components-alpha/lib/Components/Radio";
import { RadioGroup } from "@epo/epods-react-components-alpha/lib/Components/Radio-group";
import { Button } from "@epo/epods-react-components-alpha/lib/Components/Button";

export const ThemeSwitcher = ({ getStatus }: any) => {
  ...
};

const Example = () => {
  const [value, setValue] = useState("1");
  const [darkStatus, setDarkStatus] = useState(false);
  return (
    <div
      style={{
        backgroundColor: darkStatus ? "#263238" : "white",
      }}
      className={darkStatus ? "p-m dark" : "p-m"}
    >
      <h1>Inside web-component</h1>
      <ThemeSwitcher
        getStatus={(isDark: boolean) => {
          setDarkStatus(isDark);
        }}
      />
      ...
    </div>
  );
};

export default Example;`}</code>
      </pre>
    </div>
  </div>
);

export default {
  title: 'ComponentsLibrary/GettingStarted',
};

export const Theming = Story.bind({});
