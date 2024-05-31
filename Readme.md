<p align="center">
    <img width="250px" src="./logo_epo.png">
</p>
<h1 align="center">EPO Components</h1>

## Getting Started

### EPO accessibility (a11y) requirements

Please be aware, that every delivered EPO product and service must fulfill the EPO accessibility requirements (WCAG 2.1 AA).
Therefore, please read the EPO Accessibility Guidelines.

To check and verify the accessibility in your Chrome browser, please install one of the following extensions:

- [axe DevTools](https://chrome.google.com/webstore/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd) (recommended - pro or enterprise CLI version available on request)
- [AccessibilityInsights](https://accessibilityinsights.io/downloads/)
- [IBM Equal Access Accessibility Checker](https://chrome.google.com/webstore/detail/ibm-equal-access-accessib/lkcagbfjnkomcinoddgooolagloogehp)

Developers should start here - please check and verify the accessibility of your developments at least once a week.

- EPO Design System Documentation: <https://designsystem.internal.epo.org/>
- W3C WAI (Web Accessibility Initiative): <https://www.w3.org/WAI/tips/developing/>
- W3C ARIA Authoring Practices Guide (APG): <https://www.w3.org/WAI/ARIA/apg/>

Additional information can be found in EPO's confluence:

- <https://confluence-p.internal.epo.org/display/DSM/Accessibility>

### VS Code Plugins

Install the following plugins in your VS Code:

- [Import Cost](https://marketplace.visualstudio.com/items?itemName=wix.vscode-import-cost)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [EditorConfig](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)

#### VS Code Accessibility Plugins

It´s highly recommended to also install the following plugins in your VS Code:

- [axe Accessibility Linter](https://marketplace.visualstudio.com/items?itemName=deque-systems.vscode-axe-linter)
- [Web Accessibility](https://marketplace.visualstudio.com/items?itemName=MaxvanderSchee.web-accessibility)
- [HTMLHint](https://marketplace.visualstudio.com/items?itemName=mkaufman.HTMLHint)

## Running the DS

### NodeJs Version

Make sure you have NodeJs version minimum ```v18.16.0``` (older versions are not supported as they are not considered secured)

### Environment setup

To setup the environment you will need to follow the next steps to install dependencies and build the necessary files.

#### Installing dependencies

- **First time install:** Will install all the dependencies and create any symbolic links needed

    ```shell
    npm run install-all
    ```

- **Not first install:** Will update all the dependencies and symbolic links

    ```shell
    npm run bootstrap
    ```

#### Building the project

- **Full build**: With this, you will build all the packages. It is a needed step since some packages have internal dependencies between them.

    ```shell
    npm run build-prod
    ```

If you want your modifications of one package to be reflected to other packages that depend on it, you can build that specific package, thus saving some time.

- **Components specific build**: If you want to run the build for a specific package

    ```shell
    npm run lib-react-ui:build-prod # Build react-components (ckeditor-build has it as a dependency)
    npm run lib-ckeditor-build:build-prod # Build ckeditor-build (ckeditor-component has it as a dependency)
    npm run lib-ckeditor-component:build-prod # Build ckeditor-component
    ```

### Starting storybook

**NOTE:** Make sure that, for local development, _SERVE_ part of the code in ```preview.js``` and ```manager.js``` files inside of the ```.storybook``` folder are uncommented and _BUILD_ part of a code is commented.

To start up the storybook you will need to run the following command after [installing the dependencies](#installing-dependencies) and [building the project](#building-the-project).

```shell
npm run lib-react-ui:storybook
```

Once this finishes, storybook should automatically open up in your browser.

### Known issues

**Error:** _Cannot find module '../lib/CSS/sizing.min.css'_

**Solution:**

1. Change in "packages\lib-epods-react-components\config-files\rollup.config.js" line 49 ""//_" into "/_" - remove one "/", this will speed up the build.

2. Run the following build command:

    ```shell
    npm run lib-react-ui:build-prod
    ```

3. Revert the change in "packages\lib-epods-react-components\config-files\rollup.config.js" line 49 done in **step 1**

**Error:** Missing styling in storybook components

**Solution:**

- Run the following command to remove and regenerate internal symbolic links

    ```shell
    npx lerna clean
    npm run bootstrap
    ```

### Deploying storybook on drupal

- Get the code from <https://git.epo.org/web/ds_epoDesignSystemDrupal>
- Go to DsRepo/sites folder
- Change the CSS from preview.js and manager.js from serve to build (meaning to uncomment and comment the appropriate one)
- Run the storybook command on your local machine depending on your target branch
- Copy storybook-v3 folder + logo + upload.php
- Login in CI, <https://ci.internal.epo.org/master01/job/DesignSystem/job/Drupal/>

## Testing

### Running unit tests

Run the following command to execute the unit tests:

```console
npm run lib-react-ui:test
```

### DevOps Section

Build Docker image: docker build . -t <APP_NAME>
Execute image: docker run -p 3000:80 -e REACT_APP_API_HOST=https://URL_API_MANAGEMENT_ENVIRONMENT -t <APP_NAME>

## Learn More

Further additional and essential developer documentation, incl. accessibility requirements, can be found in the EPO Design System [Drupal page](https://designsystem.internal.epo.org/).

Visit the [open doors session section](https://designsystem.internal.epo.org/resources-and-support/open-door-sessions) for more information on how to contact the Design system team.

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

Max's notes:

yarn config set network-timeout 600000 -g

---

## Setup VDI

1. Download VSCode + git core (W:/EPM/Software)
    - Download VSCode from here, <https://code.visualstudio.com>
    - Install WSL in VSCode
    - Install git credentials core <https://gitforwindows.org/>
    - Search after git-credential-manager-core.exe (you need it later) and save the path [C:\Users\<USERNAME>\AppData\Local\GitHubDesktop\app-3.2.6\resources\app\git\mingw64\bin\git-credential-manager-core.exe]
    - Alternatives: [/mnt/c/Users/<USERNAME>/AppData/Local/Programs/Git/mingw64/bin/git-credential-manager-core.exe]

2. Setup wsl
    - If you run into issues here: From the Start Menu, open the Control Panel and click on the Programs and Features applet. On the left side, you will see a link 'Turn Windows features on or off', click it and change to the opposite setting.
    - Open Terminal: wsl --install -d Ubuntu-22.04

3. Setup git
    - On WSL run sudo apt-get install git
    - Then run:
        - ```git config --global user.name "User Name"```
        - ```git config --global user.email "user-email@domain"```
        - ```git config --global credential.helper "/mnt/c/Users\<USERNAME>\AppData\Local\GitHubDesktop\app-3.2.6\resources\app\git\mingw64\bin\git-credential-manager-core.exe"```

4. Setup Node (<https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-wsl?source=recommendations#install-nvm-nodejs-and-npm>)
    - ```sudo apt-get install curl```
    - ```curl -o- <https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh> | bash```
    - ("To verify installation, enter: command -v nvm ...this should return 'nvm', if you receive 'command not found' or no response at all, close your current terminal, reopen it, and try again.")
    - ```nvm ls```
    - Install the current stable LTS release of Node.js (recommended for production applications): ```nvm install --lts``` OR ```nvm install <NODE_VERSION>``` (e.g., ```nvm install 18.16.1```)

5. Clone DS and start it
    - git clone <https://git.epo.org/web/ds_epoDesignSystemComponents.git>

6. Deploy Storybook
    - npm run install-all
    - npm run build-prod
    - npm run lib-react-ui:storybook
    - if Storybook doesn't show styles correctly you can run the following commands, as specified in the [known issues](#known-issues)

        ```bash
        npx lerna clean
        npm run bootstrap
        ```

7. Reset WSL user password
    - Open cmd.exe
    - Type wsl -u root
    - Type passwd username and change the password
    - Type exit

8. Create a personal access token for Github
    - <https://git.epo.org/platform/docs/blob/master/gh-migration/individuals.md>
