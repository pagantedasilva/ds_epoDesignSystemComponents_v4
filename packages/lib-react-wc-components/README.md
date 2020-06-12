
<p align="center">
    <img width="250px" src="./docs/logo_epo.png">
</p>
<h1 align="center">EPO Components</h1>

[![Generic badge](https://img.shields.io/badge/release-v0.1.11-blue.svg)](https://beagle.internal.epo.org/designsystem/) [![Maintenance](https://img.shields.io/badge/Maintained-yes-green.svg)](https://beagle.internal.epo.org/designsystem/) [![made-with-web-components](https://img.shields.io/badge/Made%20with-WebCcomponents-1f425f.svg)](https://www.webcomponents.org/)


The **EPO Design system** aims to build common ground on how to build applications for the EPO community,
by so creating a consistent experience in all EPO applications.

## lib-react-wc-components

 EPO Web Components set, are distributed as ES modules. To use them efficiently, you need to have a project that handles them.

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
The EPO Web Components are deistributed as npm packages.

```
npm install @epo/react-wc-ui-components
```

##### CSS Framework
```
npm install @epo/css-framework
```

##### Add [polyfills](https://github.com/webcomponents/polyfills/tree/master/packages/webcomponentsjs)
Although most modern browsers ship with built-in support for Web Components, there are still users out there with older browsers. If you want to make your app available to them as well, you want to include polyfills that emulate the functionality in browsers without native support.

The webcomponents.js polyfill comes with a loader script that can be used to load only the polyfills a particular browser needs. It loads the polyfills dynamically, so it cannot be imported directly as a JS dependency that gets built by Webpack, rather you need to copy over the dependencies and include the loader in your index file. The library also includes a ES5 compatibility script in case you transpile your app into ES5.

```
npm install @webcomponents/webcomponentsjs
```
**Load polyfills**

```
import '@webcomponents/webcomponentsjs';
```
### Usage
##### Import components and css-framework to your project

In the main index file of your project you can add a built css file in this way:
```
import '@epo/react-wc-ui-components'
```

And then for using it:

```
<epo-button>Send</epo-button>
```


### Components

The components avaliable in this library are:

<table><tbody><tr><td>
			<ul><a href="#"><li>Panel</li></a>
			<a href="#"><li>Icon</li></a>
			<a href="#"><li>Card</li></a>
			<a href="#"><li>ProgressBar</li></a>
			<a href="#"><li>Slider</li></a>
			<li>Feedback</li>
			<li>Notification</li>
			<a href="#"><li>Tag</li></a>
			<a href="#"><li>Toggle</li></a>
			<a href="#"><li>Tooltip</li></a>
			</ul></td>
			<td>
			<ul>
			<a href="#"><li>TableTree</li></a>
			<a href="#"><li>Link</li></a>
			<a href="#"><li>Button</li></a>
			<a href="#"><li>ProgressSteps</li></a>
			<a href="#"><li>Dialog</li></a>
			<a href="#"><li>Drawer</li></a>
			<a href="#"><li>Datepicker</li></a>
			<a href="#"><li>Input</li></a>
			<a href="#"><li>Breadcrumbs</li></a>
			</ul></td>
</tr></tbody></table>