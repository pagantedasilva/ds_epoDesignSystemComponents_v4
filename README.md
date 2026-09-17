<p align="center">
    <img width="250px" src="./logo_epo.png">
</p>

# EPO Design System

## Working with the DS

The design system (DS) team uses [Windows Subsystem for Linux (WSL)](https://learn.microsoft.com/en-us/windows/wsl/) to work within the EPO environment (Citrix VDI). In this section you will find an step-by-step explanation of how to set up WSL and the DS project, to be able to run and work with it.

> **WARNING**
> In the following sections you will find a [list of the software](#software-and-tooling) and the [setup](setup-wsl) the DS team uses. Feel free to use the tooling and environment you are most comfortable with, but we only support the software and setup mentioned in this guide.

### Software and tooling

> **NOTE**
> As mentioned in the PDF onboarding you to EPO and CITRIX, the EPO has an internal folder **`W:/EPM/Software`** with some of the necessary installers. Those installers will be allowed to use higher privileges within the VDI, so it is recommended installing from there if possible.

All the software mentioned should be straightforward to find and install, no higher privileges required. Please check any and all installers before running them. All the software in this section should be installed within the Windows machine.

- Install VSCode, installer available in **`W:\EPM\Software\V\VSCode`**.
- Install [WSL extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-wsl) in VSCode.
- Set up `Git`, follow GitHub's [documentation](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git#setting-up-git).

#### Extra information and sources

- Developing in WSL within VScode: [official documentation](https://code.visualstudio.com/docs/remote/wsl).
- Git & GitHub: GitHub's [documentation](https://docs.github.com).

### Set up WSL

It is recommended to read WSL's [official documentation](https://learn.microsoft.com/en-us/windows/wsl) before proceeding. It isn't mandatory but will help you understand what you are doing and why. All the steps that are shown in this guide come from the official WSL documentation. We have linked the specific sections matching each step.

The DS is using the Linux distribution `Ubuntu-22.04`, it should be supported until Apr 2032 as per [Ubuntu's release cycle](https://ubuntu.com/about/release-cycle). Same as with the tooling, you are welcome to use any OS you are comfortable with, but the DS team will only give support to the one specified in this guide.

In this section you will need to use different terminals. We recommend using Windows' program `Terminal` that allows for different terminals to live within the same window.

#### Install WSL on Windows

To install WSL, you will need to open `PowerShell` terminal and run the following command: `wsl --install -d Ubuntu-22.04`. This command will install WSL and the Ubuntu distribution in one go. Installation may take a few minutes, and you will need to restart the VDI after this process.

> **IMPORTANT**
> The next steps and commands will be executed within the WSL. To open a terminal into the WSL you can either open the `WSL` app or open it from the `Terminal` selector.
>
> | ![WSL App](readme-img/wsl-app.png) |
> | :--------------------------------: |
> |             _WSL APP_              |
>
> | ![Open Ubuntu from Terminal](readme-img/terminal-app-selector.png) |
> | :----------------------------------------------------------------: |
> |                      _Terminal APP selector_                       |

### Set up NodeJS on WSL

The DS team uses `NVM`, a node version manager, to quickly install and switch between versions of NodeJS. To install and set up NodeJS, you will need to follow the steps below, matching the [official WSL documentation](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-wsl?source=recommendations#install-nvm-nodejs-and-npm).

First, install cURL (a tool used for downloading content from the internet in the command-line) with:

```shell
sudo apt-get install curl
```

Then, install NVM with:

```shell
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
```

> **NOTE**
> Installing a newer version of NVM using cURL will replace the older one, leaving the version of Node you've used NVM to install intact. For more information, see the [GitHub project page for the latest release information on NVM](https://github.com/nvm-sh/nvm).

To verify installation, enter: `command -v nvm`. This should return **_nvm_**, if you receive **_command not found_** or no response at all, close your current terminal, reopen it and try again.

After verifying the installation, you can install the current stable LTS release of Node.js (recommended for production applications):

```shell
nvm install --lts
```

It is also possible to install an specific version using:

```shell
nvm install <NODE_VERSION> # (e.g., nvm install 20.13.1)
```

The NodeJS version used in the DS is the latest LTS `20.X` (20.13.1 - latest LTS at the time of writing this document).

> **WARNING**
> Older versions are not supported, as they are not considered secure.

After verifying the installation, you can list which versions of Node are currently installed `nvm ls`.

| ![nvm ls example output](readme-img/nvm-ls.png) |
| :---------------------------------------------: |
|             _nvm ls example output_             |

### Set up Git on WSL

To set up Git within the WSL, you will need to follow the next steps described on the [official WSL documentation](https://learn.microsoft.com/en-us/windows/wsl/tutorials/wsl-git).

First, you need to install Git within the WSL using the following command:

```shell
sudo apt-get install git
```

Once the installation finishes, you will set up the user. You can set them up globally:

```shell
git config --global user.name "User Name"
git config --global user.email "user-email@domain"
```

Finally, you will need to set up the credential helper:

```shell
git config --global credential.helper "/mnt/c/Users/<USERNAME>/AppData/Local/Programs/Git/mingw64/bin/git-credential-manager.exe"
```

#### GitHub token

For security reasons EPO works with personal access tokens (PAT). Please follow the [steps provided by Platforms](https://git.epo.org/platform/docs/blob/master/gh-migration/individuals.md#setup) to set up your token if you still don't have it.

#### Cloning the DS repository

Now that you have all the necessary configurations and our token setup, you're ready to clone the DS repository.

```shell
git clone https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4.git
```

> **NOTE**
> If you still haven't signed in with GitHub, you might be prompted to do so at this step or after doing some other git command. Please follow the document provided in the [GitHub token](#github-token) section.

### Running DS

#### Set up pnpm and activate it

> [!IMPORTANT]
> To use the `pnpm` version specified in the `packageManager` field, enable Corepack.
> This ensures that the correct version of `pnpm` is used for the project and automatically downloads it when needed.

```shell
corepack enable
```

Alternatively, you can install the required `pnpm` version manually:

```shell
curl -fsSL https://get.pnpm.io/install.sh | env PNPM_VERSION=10.34.5 sh -
export PATH="$HOME/.local/share/pnpm:$PATH"
```

> **WARNING**
> The installing and building steps of DS might take quite some time. Unless an error pops up, do not terminate the process even if it seems frozen. The process might take 10-20 min depending on your machine.

First, you need to access the folder that contains the DS (usually _ds_epoDesignSystemComponents_v4_).

```shell
cd ds_epoDesignSystemComponents_v4
```

To start the DS, you need to install all the dependencies and build the project.

#### Typical workflow

Step 1: **install dependencies**

```shell
pnpm run install-all
```

Step 2: **build packages**

- build all the packages with on command:

  ```shell
  pnpm run build-prod
  ```

- build specific package:

  ```shell
  pnpm run lib-react-ui:build-prod # Build react-components (ckeditor-build and react-components-corporate have it as a dependency)
  pnpm run lib-ckeditor-build:build-prod # Build ckeditor-build (ckeditor-component has it as a dependency)
  pnpm run lib-ckeditor-component:build-prod # Build ckeditor-component
  pnpm run lib-react-ui-corporate:build-prod # Build react-components-corporate
  pnpm run lib-svg-icons:build-prod # Build svg-icon
  ```

Step 3: **launch Neutral Storybook**

3.1. Launch in development mode:

```shell
pnpm run lib-react-ui:storybook
```

3.2. Serve the compiled @epo/epods-react-components Storybook (port 8080):

```shell
pnpm run lib-react-ui:build-storybook
pnpm run server
```

Step 4: **launch Corporate Storybook**

4.1. Launch in development mode:

```shell
pnpm run lib-react-ui-corporate:storybook
```

4.2. Serve the compiled @epo/epods-react-components-corporate Storybook (port 8081):

```shell
pnpm run lib-react-ui-corporate:build-storybook
pnpm run corporate-server
```

If you find any issues, please check the [known issues](#known-issues) section, you might find the solution there.

For extra information about the setup, please take a look at the [Environment setup](#environment-setup) section.

## EPO accessibility (a11y) requirements

Every delivered EPO product and service must fulfill the EPO accessibility requirements (WCAG 2.1 AA).
Therefore, please read the EPO Accessibility Guidelines.

To check and verify the accessibility in your Chrome browser, install one of the following extensions:

- [axe DevTools](https://chrome.google.com/webstore/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd) (recommended - pro or enterprise CLI version available on request)
- [AccessibilityInsights](https://accessibilityinsights.io/downloads/)
- [IBM Equal Access Accessibility Checker](https://chrome.google.com/webstore/detail/ibm-equal-access-accessib/lkcagbfjnkomcinoddgooolagloogehp)

As a developer, check and verify the accessibility of your developments at least once a week.

- EPO Design System Documentation: <https://designsystem.apps.epo.org/>
- W3C WAI (Web Accessibility Initiative): <https://www.w3.org/WAI/tips/developing/>
- W3C ARIA Authoring Practices Guide (APG): <https://www.w3.org/WAI/ARIA/apg/>

Additional information can be found in DS' [website](https://designsystem.internal.epo.org/resources-and-support/getting-started/developers/accessibility).

### VS Code plugins

Install the following plugins in your VS Code:

- [Import Cost](https://marketplace.visualstudio.com/items?itemName=wix.vscode-import-cost)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [EditorConfig](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)

#### VS Code Accessibility plugins

It´s highly recommended to also install the following plugins in your VS Code:

- [axe Accessibility Linter](https://marketplace.visualstudio.com/items?itemName=deque-systems.vscode-axe-linter)
- [Web Accessibility](https://marketplace.visualstudio.com/items?itemName=MaxvanderSchee.web-accessibility)
- [HTMLHint](https://marketplace.visualstudio.com/items?itemName=mkaufman.HTMLHint)

## Known issues

<!-- TODO revise section -->

**Error:** _During BackstopJS or puppeteer test execution, you may encounter the following error:_

```bash
Error: Could not find expected browser (chrome) locally. Run npm install to download the correct Chromium revision (1022525).
```

**Cause:**  
This is usually caused by the way **pnpm** manages node_modules and caching. puppeteer's `chromium` binary is stored inside `.pnpm` virtual directories, which can prevent automatic downloading or correct path resolution. Simply running `pnpm install` may not always fetch the Chromium binary due to lifecycle script limitations (`ignore-scripts = true`) or pnpm's symlinked folder structure.

**Solution:**  
Manually run `puppeteer`'s install script to ensure `chromium` is downloaded correctly:

```bash
# this no longer relevant for puppeteer@22.15.0 (after backstopjs update from 6.1.1 (with puppeteer@15.5.0) to 6.3.25)
# node node_modules/.pnpm/puppeteer@15.5.0/node_modules/puppeteer/install.js

# for puppeteer@22.15.0 + update engineOptions: { executablePath: '/usr/bin/chromium-browser' }
# OR to follow guide https://learn.microsoft.com/en-us/windows/wsl/tutorials/gui-apps#install-google-chrome-for-linux and set { executablePath: '/usr/bin/google-chrome' }
sudo apt install chromium-browser
```

After this, the .local-chromium folder should appear in `puppeteer`'s package directory, and BackstopJS should be able to launch Chrome without errors.

_Additional resources_: for more details on troubleshooting `puppeteer` browser issues, refer to the official guide: [Puppeteer rroubleshooting](https://github.com/puppeteer/puppeteer/blob/main/docs/troubleshooting.md).

**Error:** _Cannot find module '../lib/CSS/sizing.min.css'_

**Solution:**

1. Change in "packages\lib-epods-react-components\config-files\rollup.config.js" line 49 ""//_" into "/_" - remove one "/", this will speed up the build.

2. Run the following build command:

   ```shell
   npm run lib-react-ui:build-prod
   ```

3. Revert the change in "packages\lib-epods-react-components\config-files\rollup.config.js" line 49 done in **step 1**

## Testing

### Running unit tests

Run the following command to execute the unit tests:

```console
pnpm run lib-react-ui:test
```

## Learn more

Further additional and essential developer documentation, incl. accessibility requirements, can be found in the EPO Design System [website](https://designsystem.internal.epo.org/).

Visit the [open doors session section](https://designsystem.internal.epo.org/resources-and-support/open-door-sessions) for more information on how to contact the Design System team.

To learn React, check out the [React documentation](https://react.dev/).
