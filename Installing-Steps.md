# **Windows 11**

1. Download and install [Visual Studio code](https://code.visualstudio.com/)
2. Download [git credentials core](https://gitforwindows.org/) (required for Epo git hub account with WSL)
3. Setup WSL 
    1. Open command prompt or powershel 
    1. Run `wsl --install`
    2. Reboot the wsl system
4. Login at wsl machine by typing the name of the wsl in windows search 
5. Install nvm and nodeJS. Details [here](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-wsl?source=recommendations#install-nvm-nodejs-and-npm)
6. Install Git
    1. Generate a token in case you don't have. Folow the stesp from [here](https://git.epo.org/platform/docs/blob/master/gh-migration/individuals.md)
    2. Configure Git. Details [here](https://confluence-p.internal.epo.org/display/EA/Frontend+development+-+tips) and [here](https://learn.microsoft.com/en-us/windows/wsl/tutorials/wsl-git)
9. Clone DS library - git clone [DS repo](https://git.epo.org/web/ds_epoDesignSystemComponents/tree/develop)
10. Setup DS library 
    1. Go into the folder cloned before
    2. Run `npm run install-all`
    3. Run `npm run lib-react-ui:build-prod`
11. Start the DS libray 
    1. Run `npm krun lib-react-ui:storybook`



