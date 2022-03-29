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

### NodeJs Version

Make sure you have NodeJs version v12 or v14 installed.

### Install the app

* Disconnect the VPN
* Run _npm run install-all_

### Start the app

Initial step:
* run _npm run lib-react-ui:build-prod_
* Delete .cache folder in "..\packages\lib-epods-react-components\node_modules"
* 
* Optionally if above fails or you want to build faster ...
* change in "packages\lib-epods-react-components\config-files\rollup.config.js" line 49 ""//*" into "/*" - remove one "/"
* run _npm run lib-react-ui:build-prod_ again
* revert the change in "packages\lib-epods-react-components\config-files\rollup.config.js" line 49
  
Development: 
* Run _npm run lib-react-ui:storybook_

## Testing

### Running unit tests

To run the unit tests use:
### `npm run lib-react-ui:test`

### DevOpts Section

Build Docker image: docker build . -t <APP_NAME>
Execute image: docker run -p 3000:80 -e REACT_APP_API_HOST=https://URL_API_MANAGEMENT_ENVIRONMENT -t  <APP_NAME>


## Learn More
Further additional and essential developer documentation incl. accessibility requirements can be found in the EPO Design System Documentation. Developers, please start here: https://batavia.internal.epo.org/designsystemmaster/getting-started/developers

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

Max's notes:

yarn config set network-timeout 600000 -g

