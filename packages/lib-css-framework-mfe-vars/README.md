<p align="center">
    <img width="250px" src="./logo_epo.png">
</p>
<h1 align="center">EPO Components</h1>

[![Generic badge](https://img.shields.io/badge/release-v0.1.5-blue.svg)](https://beagle.internal.epo.org/designsystem/) [![Maintenance](https://img.shields.io/badge/Maintained-yes-green.svg)](https://beagle.internal.epo.org/designsystem/) 

The **EPO Design system** aims to build common ground on how to build applications for the EPO community,
by so creating a consistent experience in all EPO applications.

## lib-css-framework
The CSS-Framework is a package of classes and variables defined by the EPO team to be applied to the applications.

### Installing css-framework
```javascript
npm install @epo/css-framework
 ```


### Adding css-framework to your project
In the main index file of your react project you can add a built CSS file in this way:

```javascript
import '@epo/css-framework/lib/index.min.css'
```

##  How to use in React aplications 
### Inline styling
Inline styles are specified with a JavaScript object that is sent directly using the HTML or JSX. It is necessary to replace in the keys of the objects that contain the character "-" with camelCase text. 
import React from "react";

```javascript
import "@epo/css-framework/lib/index.min.css";

function sampleCode() {
  const titleStyles = {
    color: "var(--epods--color-primary)"
  };

  return (
    <div className="App">
      <h4 style={titleStyles}>Sample code</h4>
      <button style={{ backgroundColor: "var(--epods--color-brand-red)" }}>
        Native button
      </button>
    </div>
  );
}
export default sampleCode;
```


There are two options:
-	Create an object with style information, and refer to it in the style attribute.
```javascript
 style={titleStyles}
```

-	Style the component passing the style directly.
```javascript
 style={{ backgroundColor: "var(--epods--color-brand-red)" }} 
```

### CSS Stylesheet
To use this method it is only necessary to import the CSS 
import React from "react";

```javascript
import "@epo/css-framework/lib/index.min.css";

const Example = () => (
  <>
    <h4 className="text-uppercase">Sample code</h4>
    <button className="py-3">Native button</button>
  </>
);
```


### CSS Modules

A CSS Module is a CSS file in which all the class names are local, so that all the styles of a component are in one place and applied to that particular component.
First, we define a CSS file with the styles: ./styles.module.css

```javascript

:local(.button) {
  color: var(--epods--color-primary);
}
:local(.title) {
  background-color: var(--epods--color-brand-red);
}
```

Then, you can import and use the style sheet in the component.
import React from "react";

```javascript
import "@epo/css-framework/lib/index.min.css";
import styles from "./styles.module.css";

function SampleCode() {
  return (
    <div className="SampleCode">
      <h4 className={styles.title}>Sample code</h4>
      <button className={styles.button}>
        Native button
      </button>
    </div>
  );
}
export default SampleCode;
```

### Styletron

Styletron allows us to style React components with high performance and abstract style at the component level. The library proposes a good CSS in JS solution creating a custom component of React that Styletron renders as common elements of the HTML. To use the library you need to provide an instance of the ‘Styletron engine’ as a wrapper for your application.
To use the library you need to install the ‘styletron-engine-atomic’ and ‘styletron-react’ packages from npm repository.
In the next section you can see a very simple example of using the library. In this case we have used ‘styled’ function, this function expects two arguments:
-	Element type: The underlying DOM element should be used.
-	Style function/object: Styles to be applied.  

```javascript
import React from "react";

import { Provider as StyletronProvider, styled } from "styletron-react";
import { Client as Styletron } from "styletron-engine-atomic";

import style from "@epo/css-framework/lib/index.min.css";

function SampleCode() {
  //Create a client engine instance
  const engine = new Styletron();

  //Create styled components with styled function
  const Button = styled("button", props => ({
    backgroundColor: 'var(--epods--color-brand-red)',
    ':hover': {
      backgroundColor: 'var(--epods--color-secondary)',
    },
  }))

  const Title = styled("h4", props => ({
    color: 'var(--epods--color-primary)'
  }))

  return (
    // 2. Provide the engine to the app
    <StyletronProvider value={engine}>
      <div className="App">
        <Title className={style.textUppercase}>Sample code</Title>
        <Button className="py-3">Native button</Button>
      </div>
    </StyletronProvider>
  );
}

export default SampleCode;
```


	
