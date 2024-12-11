# **Windows 11**

1. Download and install [Visual Studio code](https://code.visualstudio.com/)
2. Install wsl extension in Visual Studio Code 
3. Download [git credentials core](https://gitforwindows.org/) (required for Epo git hub account with WSL)
4. Setup WSL 
    1. Open command prompt or powershel 
    1. Run `wsl --install`
    2. Reboot the wsl system
5. Login at wsl machine by typing the name of the wsl in windows search 
6. Install nvm and nodeJS. Details [here](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-wsl?source=recommendations#install-nvm-nodejs-and-npm)
7. Install Git
    1. Generate a token in case you don't have. Folow the steps from [here](https://git.epo.org/platform/docs/blob/master/gh-migration/individuals.md)
    2. Run *git config --global user.name "User Name"*
    3. Run *git config --global user.email "user-email@domain" *
    4. Run *git config --global credential.helper "/mnt/c/Program\ Files/Git/mingw64/bin/git-credential-manager-core.exe"*.
       Note: Search before for git-credential-manager-core.exe. You will find it if you installed git credentials core on previoous step. I have it under /c/Users/IP93816/AppData/Local/Programs/Git/mingw64/bin/git-credential-manager-core.exe
    6. More Details [here](https://confluence-p.internal.epo.org/display/EA/Frontend+development+-+tips) and [here](https://learn.microsoft.com/en-us/windows/wsl/tutorials/wsl-git)
9. Clone DS library - git clone [DS repo](https://git.epo.org/design-system/ds_epoDesignSystemComponents/tree/develop)
10. Setup DS library 
    1. Go into the folder cloned before
    2. Run `npm run install-all`
    3. Run `npm run lib-react-ui:build-prod`
11. Start the DS libray 
    1. Run `npm run lib-react-ui:storybook`



