<p align="center">
    <img width="250px" src="./logo_epo.png">
</p>

# EPO Design System

## Working with the DS

The design system (DS) team uses [Windows Subsystem for Linux (WSL)](https://learn.microsoft.com/en-us/windows/wsl/) to work within the EPO environment (Citrix VDI). In this section you will find an step-by-step explanation of how to setup WSL and the DS project, to be able to run and work with it.

> [!WARNING]  
> In the following sections you will find a [list of the software](#software-and-tooling) and the [setup](setup-wsl) the DS team uses, feel free to use the tooling and environment you are most comfortable with, but we only support the software and setup mentioned in this guide.

### Software and tooling

> [!NOTE]
> As mentioned in the PDF onboarding you to EPO and CITRIX, the EPO has an internal folder **`W:/EPM/Software`** with some of the necessary installers. Those installers will be allowed to use higher privileges within the VDI, so it is recommended installing from there if possible.

All the software mentioned should be straightforward to find and install, no higher privileges required. Please check any and all installers before running them. All the software in this section should be installed within the Windows machine.

- Install VSCode, installer available in **`W:\EPM\Software\V\VSCode`**.
- Install [WSL extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-wsl) in VSCode.
- Set up `Git`, follow GitHub's [documentation](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git#setting-up-git).

#### Extra information & sources

- Developing in WSL within VScode: [official documentation](https://code.visualstudio.com/docs/remote/wsl).
- Git & GitHub: GitHub's [documentation](https://docs.github.com).

### Setup WSL

It is recommended to read WSL's [official documentation](https://learn.microsoft.com/en-us/windows/wsl) before proceeding. It is not mandatory but will help you understand what you are doing and why. All the steps that are shown in this guide come from the official WSL documentation. We will link the specific sections matching each step.

The DS is using the Linux distribution `Ubuntu-22.04` it should be supported until Apr 2032 as per [Ubuntu's release cycle](https://ubuntu.com/about/release-cycle). Same as with the tooling, you are welcome to use any OS you are comfortable with, but the DS team will only give support to the one specified in this guide.

In this section you will need to use different terminals. We recommend using Windows' program `Terminal` that allows for different terminals to live within the same window.

#### Install WSL in Windows

To install WSL you will need to open `PowerShell` terminal and run the following command: `wsl --install -d Ubuntu-22.04`. This command will install WSL and the Ubuntu distribution in one go. Installation may take a few minutes, and you will need to restart the VDI after this process.

> [!IMPORTANT]
> The next steps and commands will be executed within the WSL. To open a terminal into the WSL you can either open the `WSL` app or open it from the `Terminal` selector.
>
> | ![WSL App](readme-img/wsl-app.png) |
> | :--------------------------------: |
> |             _WSL APP_              |
>
> | ![Open Ubuntu from Terminal](readme-img/terminal-app-selector.png) |
> | :----------------------------------------------------------------: |
> |                      _Terminal APP selector_                       |

### Setup NodeJS on WSL

The DS team uses `NVM`, a node version manager, to quickly install and switch between versions of NodeJS. To install and setup NodeJS you will need to follow the steps below, matching the [official WSL documentation](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-wsl?source=recommendations#install-nvm-nodejs-and-npm).

First, install cURL (a tool used for downloading content from the internet in the command-line) with:

```shell
sudo apt-get install curl
```

Then install NVM, with

```shell
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
```

> [!NOTE]
> Installing a newer version of NVM using cURL will replace the older one, leaving the version of Node you've used NVM to install intact. For more information, see the [GitHub project page for the latest release information on NVM](https://github.com/nvm-sh/nvm).

To verify installation, enter: `command -v nvm`. This should return **_nvm_**, if you receive **_command not found_** or no response at all, close your current terminal, reopen it, and try again.

After verifying the installation, we can install the current stable LTS release of Node.js (recommended for production applications):

```shell
nvm install --lts
```

It is also possible to install an specific version using:

```shell
nvm install <NODE_VERSION> # (e.g., nvm install 20.13.1)
```

The NodeJS version used in the DS is the latest LTS `20.X` (20.13.1 - latest LTS at the time of writing this document).

> [!WARNING]
> Older versions are not supported, as they are not considered secure.

After verifying the installation, you can list which versions of Node are currently installed `nvm ls`.

| ![nvm ls example output](readme-img/nvm-ls.png) |
| :---------------------------------------------: |
|             _nvm ls example output_             |

### Setup Git on WSL

To setup Git within the WSL we will need to follow the next steps described on the [official WSL documentation](https://learn.microsoft.com/en-us/windows/wsl/tutorials/wsl-git).

First, we will need to install Git within the WSL using the following command:

```shell
sudo apt-get install git
```

Once the installation finishes, we will setup our user. We can set them up globally:

```shell
git config --global user.name "User Name"
git config --global user.email "user-email@domain"
```

Finally, we will need to setup the credential helper:

```shell
git config --global credential.helper "/mnt/c/Users/<USERNAME>/AppData/Local/Programs/Git/mingw64/bin/git-credential-manager.exe"
```

#### GitHub token

For security reasons EPO works with personal access tokens (PAT). Please follow the [steps provided by Platforms](https://git.epo.org/platform/docs/blob/master/gh-migration/individuals.md#setup) to setup your token if you still don't have it.

#### Cloning the DS repository

Now that we have all the necessary configurations and our token setup, we are ready to clone the DS repository.

```shell
git clone https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4.git
```

> [!NOTE]
> If you still have not signed in with GitHub, you might be prompted to do so at this step or after doing some other git command. Please follow the document provided in the [GitHub token](#github-token) section.

### Running DS

<!-- TODO 1. Add pnpm installation 2. Fix npm commands using pnpm in this and following sections -->

> [!WARNING]
> The installing & building steps of DS might take quite some time, unless an error pops up, do not terminate the process even if it seems frozen. The process might take up to 20min~30min depending on your machine.

First, we will need to access the folder that the DS is contained (usually _ds_epoDesignSystemComponents_).

```shell
cd ds_epoDesignSystemComponents
```

To start the DS we will need to install all the dependencies and build the project. We will start by installing the dependencies:

```shell
npm run install-all
```

Once all the dependencies are installed, we can build the project:

```shell
npm run build-prod
```

Finally, you will be able to run `Storybook` and start working with the DS.

```shell
npm run lib-react-ui:storybook
```

If you find any issues, please check the [known issues](#known-issues) section, you might find the solution there.

For extra information about the setup, please take a look at the [Environment setup](#environment-setup) section.

## EPO accessibility (a11y) requirements

Please be aware that every delivered EPO product and service must fulfill the EPO accessibility requirements (WCAG 2.1 AA).
Therefore, please read the EPO Accessibility Guidelines.

To check and verify the accessibility in your Chrome browser, please install one of the following extensions:

- [axe DevTools](https://chrome.google.com/webstore/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd) (recommended - pro or enterprise CLI version available on request)
- [AccessibilityInsights](https://accessibilityinsights.io/downloads/)
- [IBM Equal Access Accessibility Checker](https://chrome.google.com/webstore/detail/ibm-equal-access-accessib/lkcagbfjnkomcinoddgooolagloogehp)

As a developer, please check and verify the accessibility of your developments at least once a week.

- EPO Design System Documentation: <https://designsystem.internal.epo.org/>
- W3C WAI (Web Accessibility Initiative): <https://www.w3.org/WAI/tips/developing/>
- W3C ARIA Authoring Practices Guide (APG): <https://www.w3.org/WAI/ARIA/apg/>

Additional information can be found in DS' [drupal](https://designsystem.internal.epo.org/resources-and-support/getting-started/developers/accessibility).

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

## Environment setup

To set up the environment, you will need follow the next steps to install dependencies and build the necessary files.

### Installing dependencies

- **First time install:** Will install all the dependencies and create any symbolic links needed

  ```shell
  npm run install-all
  ```

- **Not first install:** Will update all the dependencies and symbolic links

  ```shell
  npm run bootstrap
  ```

### Building the project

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

## Starting storybook

**NOTE:** Make sure that, for local development, _SERVE_ part of the code in `preview.js` and `manager.js` files inside of the `.storybook` folder are uncommented and _BUILD_ part of a code is commented.

To start the storybook you will need to run the following command after [installing the dependencies](#installing-dependencies) and [building the project](#building-the-project).

```shell
npm run lib-react-ui:storybook
```

Once this finishes, storybook should automatically open up in your browser.

## Known issues

<!-- TODO revise section -->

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

## Deploying storybook on drupal

<!-- TODO revise and remove section -->

- Get the code from <https://git.epo.org/web/ds_epoDesignSystemDrupal>
- Go to DsRepo/sites folder
- Change the CSS, from preview.js and manager.js, from serve to build (meaning to uncomment and comment the appropriate one)
- Run the storybook command on your local machine depending on your target branch
- Copy storybook-v3 folder + logo + upload.php
- Login in CI, <https://ci.internal.epo.org/master01/job/DesignSystem/job/Drupal/>

## Testing

### Running unit tests

Run the following command to execute the unit tests:

```console
npm run lib-react-ui:test
```

## Learn More

Further additional and essential developer documentation, incl. accessibility requirements, can be found in the EPO Design System [Drupal page](https://designsystem.internal.epo.org/).

Visit the [open doors session section](https://designsystem.internal.epo.org/resources-and-support/open-door-sessions) for more information on how to contact the Design System team.

To learn React, check out the [React documentation](https://react.dev/).
