<p align="center">
    <img width="250px" src="./logo_epo.png">
</p>
<h1 align="center">EPO Components</h1>


## Getting Started

### VS Code Plugins

Install following plugins in your VS Code:

[Import Cost](https://marketplace.visualstudio.com/items?itemName=wix.vscode-import-cost)

[ESLint]https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

[EditorConfig](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)

## MacOS

### Install the app

* Disconnect the VPN
* Run _npm run install-all_

### Start the app

Initial step:

* Run _npm run lib-css:build-prod_
* Run _npm run lib-css-fonts:build-prod_
  
Development: 

* Run _npm run lib-react-ui:storybook_

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.<br>
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br>
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.<br>
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.<br>
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br>
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### DevOpts Section

Build Docker image: docker build . -t <APP_NAME>
Execute image: docker run -p 3000:80 -e REACT_APP_API_HOST=https://URL_API_MANAGEMENT_ENVIRONMENT -t  <APP_NAME>


## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

Max's notes:

yarn config set network-timeout 600000 -g

