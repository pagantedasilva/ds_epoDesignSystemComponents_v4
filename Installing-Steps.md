# **Windows 11**

1. Download and install Visual Studio code
2. Download git credentials core (required for Epo git hub account with WSL)
3. Setup WSL 
    1. Run `wsl --install`
    2. Reboot the wsl system
4. Install nvm and nodeJS. Details [here](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-wsl?source=recommendations#install-nvm-nodejs-and-npm)
5. Install Git
6. Configure Git. Details [here](https://confluence-p.internal.epo.org/display/EA/Frontend+development+-+tips) and [here](https://learn.microsoft.com/en-us/windows/wsl/tutorials/wsl-git)
7. Clone DS library - git clone [DS repo](https://git.epo.org/web/ds_epoDesignSystemComponents/tree/develop)
8. Setup DS library 
    1. Go into the folder cloned before
    2. Run `npm run install-all`
    3. Run `npm run lib-react-ui:build-prod`
9. Start the DS libray 
    1. Run `npm krun lib-react-ui:storybook`



