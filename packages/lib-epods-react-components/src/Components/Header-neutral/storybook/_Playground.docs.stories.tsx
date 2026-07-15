import React from 'react';

import { HeaderNeutral, HeaderNeutralProps, HeaderDivider } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { MIcon } from '../../Icon';
import { FileNumberInput } from '../../File-number-input';
import { Button } from '../../Button';
import { EqualizeViewers } from '@epo/epods-svg-icons/lib/Icons/EqualizeViewers';
import { ApplicationNumber } from '../../Application-number';
import { useStyletron } from '../../../Themes';
import { Tooltip } from '../../Tooltip';
import { ActiveSideCanvas } from '../types';
import SettingsContainer from './components/SettingsContainer';
import PWBAppSwitcherWrapper from './components/PWBAppSwitcherWrapper';
import HelpContainer from './components/HelpContainer';

import apps from '../../AppSwitcher/storybook/pwb-nav-data';

export default {
  title: 'EPO/HeaderNeutral',
  component: HeaderNeutral,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/y4uuRPB9gh8v8qxIVKr8Mt/branch/GHxUERk9wdzzukVJtyddH4/UI-kit-3.1---Next-(BETA)?type=design&node-id=5668-11578&mode=design&t=6gf4OP4Q5tpEieDX-0', // <-- paste here!
    },
  },
};

export const PlaygroundLite = ({ ...args }: HeaderNeutralProps) => {
  const [css] = useStyletron();

  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isFamilyCCDOpen, setIsFamilyCCDOpen] = React.useState(false);
  const [isOCROpen, setIsOCROpen] = React.useState(false);
  const [isTOCOpen, setIsTOCOpen] = React.useState(false);
  const [isRightLayoutDisplayed, setIsRightLayoutDisplayed] = React.useState(true);
  const [isLeftLayoutDisplayed, setIsLeftLayoutDisplayed] = React.useState(true);
  const [isSidebarToggleButton, setIsSidebarToggleButton] = React.useState(true);

  const [isHelpEnabled, setIsHelpEnabled] = React.useState(true);
  const [isSettingsEnabled, setIsSettingsEnabled] = React.useState(true);
  const [isAppSwitcherEnabled, setIsAppSwitcherEnabled] = React.useState(true);
  const [is2ndWindowEnabled, setIs2ndWindowEnabled] = React.useState(true);
  const [hasMoreUtilityButtons, setHasMoreUtilityButtons] = React.useState(true);

  const [isFocusLockDisabled, setIsFocusLockDisabled] = React.useState(true);
  const [isHelpDefaultBehaviorDisabled, setIsHelpDefaultBehaviorDisabled] = React.useState(false);
  const [isOffsetContainerEnabled, setIsOffsetContainerEnabled] = React.useState(true);

  const [isEditActive, setEditActive] = React.useState(false);
  const [isEditFileActive, setIsEditFileActive] = React.useState(false);

  const onClickEdit = () => {
    console.log('Click on search active');
    setEditActive(!isEditActive);
  };

  const onClickEditFile = () => {
    console.log('Click on file edit');
    setIsEditFileActive(!isEditFileActive);
  };

  const extraButtons = [
    {
      label: 'Edit',
      icon: 'mode_edit',
      onClickCallback: onClickEdit,
      type: ActiveSideCanvas.EXTERNAL,
      dataMatomoId: 'search',
      matomoId: 'ds-header-extra-utilities-button-1',
      isActive: () => isEditActive,
    },
    {
      label: 'Edit outline file',
      icon: 'file_document_edit_outline',
      onClickCallback: onClickEditFile,
      type: ActiveSideCanvas.EXTERNAL,
      dataMatomoId: 'file document edit outline',
      matomoId: 'ds-header-extra-utilities-button-2',
      isActive: () => isEditFileActive,
    },
  ];

  const leftLayout = (
    <div className="d-flex align-items-center">
      <ApplicationNumber
        size={args.size}
        number="EP20177698"
        procedureType="EP"
        contextMenu={
          <Tooltip content="More actions">
            <Button className="ml-s h-auto p-xs" theme="toggle" iconBefore="more_vert" aria-label="More actions" />
          </Tooltip>
        }
      />
      <HeaderDivider />
      <Button
        theme="toggle"
        isSelected={isTOCOpen}
        aria-label="Open TOC/UA/CD"
        onClick={() => {
          setIsTOCOpen(!isTOCOpen);
        }}
        style={{
          marginRight: 'var(--epods--space-inset-s2)',
          textWrap: 'nowrap',
        }}
        size={args.size}
      >
        TOC / UA /CD
      </Button>
      <Tooltip content="Equalise viewers">
        <Button
          theme="toggle"
          endEnhancer={<EqualizeViewers size="small" />}
          aria-label="Equalise viewers"
          className='mr-s2'
          onClick={() => {
            console.log('Equalise viewers');
          }}
          size={args.size}
        />
      </Tooltip>
    </div>
  );

  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const rightLayout = (
    <>
      <Button
        theme="toggle"
        isSelected={isOCROpen}
        onClick={() => {
          setIsOCROpen(!isOCROpen);
        }}
        iconBefore="reports_statistics"
        style={{
          marginRight: 'var(--epods--space-inset-s2)',
          textWrap: 'nowrap',
        }}
        size={args.size}
        aria-label="OCR"
      >
        OCR
      </Button>
      <Button
        theme="toggle"
        isSelected={isFamilyCCDOpen}
        style={{
          textWrap: 'nowrap',
        }}
        onClick={() => {
          console.log('Family CCD panel open');
          setIsFamilyCCDOpen(!isFamilyCCDOpen);
        }}
        size={args.size}
        aria-label="Family CCD"
      >
        Family CCD
      </Button>
      <HeaderDivider />
      <FileNumberInput
        dossiers={dossiers}
        inputPlaceholder="Enter file number"
        actionButtonTooltip="Open"
        onItemSelect={(item) => console.log('item selected', item)}
        onInputSelect={(value) => console.log('input selected', value)}
        onButtonClick={(value) => console.log('button clicked', value)}
        size={args.size}
      />
      <HeaderDivider />
    </>
  );

  const AppSwitcherContainer = () => (
    <PWBAppSwitcherWrapper
      apps={apps}
      onStateChange={(newUserData) => {
        console.log(newUserData);
      }}
      dragOverlayZIndex={1142}
    />
  );

  return (
    <>
      <HeaderNeutral
        {...args}
        tooltipProductLogo="Digital File Repository"
        toggleSidebar={isSidebarToggleButton}
        onClickSidebarToggle={() => {
          setIsSidebarOpen(!isSidebarOpen);
        }}
        productLogo
        productLogoContainer={<MIcon icon="toolbar_position_top" size="medium" />}
        productName="Digital file repository"
        extraUtilityActions={hasMoreUtilityButtons ? extraButtons : []}
        utilityConfigProps={{
          [ActiveSideCanvas.SECOND_WINDOW]: {
            buttonProps: {
              isEnabled: is2ndWindowEnabled,
              tooltip: 'Second window',
              dataProjectMatomoId: 'click-2ndWindow-project',
              onClick: (event) => console.log(event),
            },
          },
          [ActiveSideCanvas.HELP]: {
            buttonProps: {
              isEnabled: isHelpEnabled,
              disableDefaultBehavior: isHelpDefaultBehaviorDisabled,
              tooltip: 'Help',
              dataProjectMatomoId: 'click-help-project',
              onClick: (event) => {
                console.log(event);
                if (isHelpDefaultBehaviorDisabled) {
                  window.open('https://epo.org', '_blank');
                }
              },
            },
            sideCanvasProps: {
              title: 'Help',
              container: HelpContainer,
            },
          },
          [ActiveSideCanvas.SETTINGS]: {
            buttonProps: {
              isEnabled: isSettingsEnabled,
              tooltip: 'Settings',
              dataProjectMatomoId: 'click-settings-project',
              onClick: (event) => {
                console.log('settings clicked', event);
              },
            },
            sideCanvasProps: {
              title: 'Settings',
              container: SettingsContainer,
            },
          },
          [ActiveSideCanvas.APP_SWITCHER]: {
            buttonProps: {
              isEnabled: isAppSwitcherEnabled,
              tooltip: 'App switcher',
              dataProjectMatomoId: 'click-appSwitcher-project',
            },
            sideCanvasProps: {
              container: AppSwitcherContainer,
            },
          },
        }}
        leftLayoutClassname={css({ width: '50%', display: 'flex' })}
        leftLayout={isLeftLayoutDisplayed ? leftLayout : null}
        rightLayoutClassname={css({
          width: '50%',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
        })}
        rightLayout={isRightLayoutDisplayed ? rightLayout : null}
        sideCanvasProps={{
          focusLockOverrides: { disabled: isFocusLockDisabled },
          offsetContainer: isOffsetContainerEnabled,
        }}
      />
      <div className="p-m">
        <p className="text-bold">State of neutral header elements</p>
        <p>Sidebar is {isSidebarOpen ? 'open' : 'closed'}</p>
        <p>Family CCD is {isFamilyCCDOpen ? 'open' : 'closed'}</p>
        <p>OCR panel is {isOCROpen ? 'open' : 'closed'}</p>
        <div className="mt-m">
          <Button
            theme="toggle"
            isSelected={isLeftLayoutDisplayed}
            onClick={() => {
              setIsLeftLayoutDisplayed(!isLeftLayoutDisplayed);
            }}
            iconBefore={isLeftLayoutDisplayed ? 'visibility_off' : 'visibility'}
            className="mr-m"
          >
            {isLeftLayoutDisplayed ? 'Hide left layout' : 'Show left layout'}
          </Button>
          <Button
            theme="toggle"
            isSelected={isRightLayoutDisplayed}
            onClick={() => {
              setIsRightLayoutDisplayed(!isRightLayoutDisplayed);
            }}
            iconBefore={isRightLayoutDisplayed ? 'visibility_off' : 'visibility'}
            className="mr-m"
          >
            {isRightLayoutDisplayed ? 'Hide right layout' : 'Show right layout'}
          </Button>
          <Button
            theme="toggle"
            isSelected={hasMoreUtilityButtons}
            onClick={() => {
              console.log('Change the state');
              setHasMoreUtilityButtons(!hasMoreUtilityButtons);
            }}
            iconBefore={hasMoreUtilityButtons ? 'visibility_off' : 'visibility'}
            className="mr-m"
          >
            {hasMoreUtilityButtons ? 'Hide extra utility buttons' : 'Show extra utility buttons'}
          </Button>
        </div>
        <div className="mt-m">
          <Button
            theme="toggle"
            isSelected={isSidebarToggleButton}
            onClick={() => {
              setIsSidebarToggleButton(!isSidebarToggleButton);
            }}
            iconBefore={isSidebarToggleButton ? 'visibility_off' : 'visibility'}
            className="mr-m"
          >
            {isSidebarToggleButton ? 'Hide Sidebar button' : 'Show Sidebar button'}
          </Button>
          <Button
            theme="toggle"
            isSelected={isSettingsEnabled}
            onClick={() => {
              setIsSettingsEnabled(!isSettingsEnabled);
            }}
            iconBefore={isSettingsEnabled ? 'visibility_off' : 'visibility'}
            className="mr-m"
          >
            {isSettingsEnabled ? 'Hide Settings button' : 'Show Settings button'}
          </Button>
          <Button
            theme="toggle"
            isSelected={isHelpEnabled}
            onClick={() => {
              setIsHelpEnabled(!isHelpEnabled);
            }}
            iconBefore={isHelpEnabled ? 'visibility_off' : 'visibility'}
            className="mr-m"
          >
            {isHelpEnabled ? 'Hide Help button' : 'Show Help button'}
          </Button>
          <Button
            theme="toggle"
            isSelected={is2ndWindowEnabled}
            onClick={() => {
              setIs2ndWindowEnabled(!is2ndWindowEnabled);
            }}
            iconBefore={is2ndWindowEnabled ? 'visibility_off' : 'visibility'}
            className="mr-m"
          >
            {is2ndWindowEnabled ? 'Hide Second window button' : 'Show Second window button'}
          </Button>
          <Button
            theme="toggle"
            isSelected={isAppSwitcherEnabled}
            onClick={() => {
              setIsAppSwitcherEnabled(!isAppSwitcherEnabled);
            }}
            iconBefore={isAppSwitcherEnabled ? 'visibility_off' : 'visibility'}
            className="mr-m"
          >
            {isAppSwitcherEnabled ? 'Hide App switcher button' : 'Show App switcher button'}
          </Button>
        </div>
        <div className="mt-m">
          <Button
            theme="toggle"
            isSelected={isFocusLockDisabled}
            onClick={() => setIsFocusLockDisabled(!isFocusLockDisabled)}
            iconBefore={isFocusLockDisabled ? 'lock_open' : 'lock'}
            className="mr-m"
          >
            {isFocusLockDisabled ? 'Enable focus lock' : 'Disable focus lock'}
          </Button>
          <Button
            theme="toggle"
            isSelected={!isHelpDefaultBehaviorDisabled}
            onClick={() => setIsHelpDefaultBehaviorDisabled(!isHelpDefaultBehaviorDisabled)}
            iconBefore="link"
            className="mr-m"
          >
            {isHelpDefaultBehaviorDisabled ? 'Disable Help custom behaviour' : 'Enable Help custom behaviour'}
          </Button>
          <Button
            theme="toggle"
            isSelected={isOffsetContainerEnabled}
            onClick={() => setIsOffsetContainerEnabled(!isOffsetContainerEnabled)}
            iconBefore="toolbar_position_top"
            className="mr-m"
          >
            {isOffsetContainerEnabled ? 'Disable container offset' : 'Enable container offset'}
          </Button>
        </div>
      </div>
    </>
  );
};
