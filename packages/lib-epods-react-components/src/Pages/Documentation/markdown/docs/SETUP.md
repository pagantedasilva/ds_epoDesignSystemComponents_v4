# EPO Design System

## Working with the DS

The design system (DS) team uses [Windows Subsystem for Linux (WSL)](https://learn.microsoft.com/en-us/windows/wsl/) to work within the EPO environment (Citrix VDI). In this section you will find an step-by-step explanation of how to setup WSL and the DS project, to be able to run and work with it.

>[!WARNING]  
>In the following sections you will find a [list of the software](#software-and-tooling) and the [setup](setup-wsl) the DS team uses, feel free to use the tooling and environment you are most comfortable with, but we only support the software and setup mentioned in this guide.

### Software and tooling
>
>[!NOTE]
>As mentioned in the PDF onboarding you to EPO and CITRIX, the EPO has an internal folder **`W:/EPM/Software`** with some of the necessary installers. Those installers will be allowed to use higher privileges within the VDI, so it is recommended installing from there if possible.

All the software mentioned should be straightforward to find and install, no higher privileges required. Please check any and all installers before running them. All the software in this section should be installed within the Windows machine.

* Install VSCode, installer available in **`W:\EPM\Software\V\VSCode`**.
* Install [WSL extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-wsl) in VSCode.
* Set up `Git`, follow GitHub's [documentation](https://docs.github.com/en/get-started/getting-started-with-git/set-up-git#setting-up-git).

#### Extra information & sources

* Developing in WSL within VScode: [official documentation](https://code.visualstudio.com/docs/remote/wsl).
* Git & GitHub: GitHub's [documentation](https://docs.github.com).

### Setup WSL

It is recommended to read WSL's [official documentation](https://learn.microsoft.com/en-us/windows/wsl) before proceeding. It is not mandatory but will help you understand what you are doing and why. All the steps that are shown in this guide come from the official WSL documentation. We will link the specific sections matching each step.

The DS is using the Linux distribution `Ubuntu-22.04` it should be supported until Apr 2032 as per [Ubuntu's release cycle](https://ubuntu.com/about/release-cycle). Same as with the tooling, you are welcome to use any OS you are comfortable with, but the DS team will only give support to the one specified in this guide.

In this section you will need to use different terminals. We recommend using Windows' program `Terminal` that allows for different terminals to live within the same window.

#### Install WSL in Windows

To install WSL you will need to open `PowerShell` terminal and run the following command: `wsl --install -d Ubuntu-22.04`. This command will install WSL and the Ubuntu distribution in one go. Installation may take a few minutes, and you will need to restart the VDI after this process.

>[!IMPORTANT]
>The next steps and commands will be executed within the WSL. To open a terminal into the WSL you can either open the `WSL` app or open it from the `Terminal` selector.

|![WSL App](images/wsl-app.png)|
|:--:|
|*WSL APP*|

|![Open Ubuntu from Terminal](images/terminal-app-selector.png)|
|:--:|
|*Terminal APP selector*|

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

>[!NOTE]
>Installing a newer version of NVM using cURL will replace the older one, leaving the version of Node you've used NVM to install intact. For more information, see the [GitHub project page for the latest release information on NVM](https://github.com/nvm-sh/nvm).

To verify installation, enter: `command -v nvm`. This should return ***nvm***, if you receive ***command not found*** or no response at all, close your current terminal, reopen it, and try again.

After verifying the installation, we can install the current stable LTS release of Node.js (recommended for production applications):

```shell
nvm install --lts
```

It is also possible to install an specific version using:

```shell
nvm install <NODE_VERSION> # (e.g., nvm install 20.13.1)
```

The NodeJS version used in the DS is the latest LTS `20.X` (20.13.1 - latest LTS at the time of writing this document).

>[!WARNING]
>Older versions are not supported, as they are not considered secure.

After verifying the installation, you can list which versions of Node are currently installed `nvm ls`.

|![nvm ls example output](images/nvm-ls.png)|
|:--:|
|*nvm ls example output*|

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

>[!NOTE]
> If you still have not signed in with GitHub, you might be prompted to do so at this step or after doing some other git command. Please follow the document provided in the [GitHub token](#github-token) section.

### Running DS
>
>[!WARNING]
> The installing & building steps of DS might take quite some time, unless an error pops up, do not terminate the process even if it seems frozen. The process might take up to 20min~30min depending on your machine.

First, we will need to access the folder that the DS is contained (usually *ds_epoDesignSystemComponents*).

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
