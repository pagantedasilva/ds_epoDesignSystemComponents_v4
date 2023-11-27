
<p align="center">
    <img width="250px" src="./docs/logo_epo.png">
</p>
<h1 align="center">EPO Components</h1>

[![Generic badge](https://img.shields.io/badge/release-v0.1.17-blue.svg)](https://beagle.internal.epo.org/designsystem/) [![Maintenance](https://img.shields.io/badge/Maintained-yes-green.svg)](https://beagle.internal.epo.org/designsystem/) [![made-with-react](https://img.shields.io/badge/Made%20with-React-1f425f.svg)](https://reactjs.org/)


The **EPO Design system** aims to build common ground on how to build applications for the EPO community,
by so creating a consistent experience in all EPO applications.

## lib-react-ui-components

 EPO React component set, are distributed as ES modules. To use them efficiently, you need to have a project that handles them, like the one that is created with Create React App.

### Getting Started

You’ll need to have Node installed on your machine to handle dependencies.

npm is a package manager for Node.js based projects. npm comes preinstalled with Node.js. Git application is also high recommended.

For EPO employee using a EPO computer please please send a request for installing all the software needed.

### Setup npm for internal EPO components

Edit/Create file .npmrc file or run npm config edit command, and add these lines:

```
@epo:registry=http://npms.internal.epo.org:9091/repository/npm-private 
proxy=http://thproxylb.internal.epo.org:8080/ 
https-proxy=http://thproxylb.internal.epo.org:8080/ 
loglevel=notice
```

### Installation 

##### Components
The EPO components are deistributed as npm packages.

```
npm install @epo/react-ui-components
```

##### CSS Framework
```
npm install @epo/css-framework
```

##### Internal dependencies
Styletron is a toolkit for component-oriented styling, part of the CSS in JS family.

Base Web uses Styletron as a peer dependency to style all the elements, so you need to add them as dependencies too.
```
npm install styletron-engine-atomic styletron-react
npm install @types/styletron-standard @types/styletron-react @types/styletron-engine-atomic
```

In order to use EPO Components, you need to do a small setup and wrap the root of your application with StyletronProvider components

```
import {Client as Styletron} from 'styletron-engine-atomic';
import {Provider as StyletronProvider} from 'styletron-react';
const engine = new Styletron();

export default function Hello() { return ( 
      <StyletronProvider value={engine}>
         <EpoComponents>
         </EpoComponents>
      </StyletronProvider>
); }
```
### Usage
##### Import components and css-framework to your project

In the main index file of your react project you can add a built css file in this way:
```
import '@epo/react-ui-components'
```

The way of importing components is (e.g. Button):
```
import { Button } from ‘@epo/react-ui-components’
```
And then for using it:

```
<Button>Button text</Button>
```
### Components

The components avaliable in this library are:


<table><tbody><tr><td>
			<ul><a href="./docs/components/accordion/README.md"><li>Panel</li></a>
			<a href="./docs/components/icon/README.md"><li>Icon</li></a>
			<a href="./docs/components/card/README.md"><li>Card</li></a>
			<a href="./docs/components/progress-bar/README.md"><li>ProgressBar</li></a>
			<a href="./docs/components/slider/README.md"><li>Slider</li></a>
			<li>Feedback</li>
			<li>Notification</li>
			<a href="./docs/components/tag/README.md"><li>Tag</li></a>
			<a href="./docs/components/toggle/README.md"><li>Toggle</li></a>
			<a href="./docs/components/tooltip/README.md"><li>Tooltip</li></a>
			</ul></td>
			<td>
			<ul>
			<a href="./docs/components/table-tree/README.md"><li>TableTree</li></a>
			<a href="./docs/components/link/README.md"><li>Link</li></a>
			<a href="./docs/components/button/README.md"><li>Button</li></a>
			<a href="./docs/components/progress-steps/README.md"><li>ProgressSteps</li></a>
			<a href="./docs/components/dialog/README.md"><li>Dialog</li></a>
			<a href="./docs/components/drawer/README.md"><li>Drawer</li></a>
			<a href="./docs/components/datepicker/README.md"><li>Datepicker</li></a>
			<a href="./docs/components/input/README.md"><li>Input</li></a>
			<a href="./docs/components/breadcrumbs/README.md"><li>Breadcrumbs</li></a>
			</ul></td>
</tr></tbody></table>