import React from 'react';

import { HeaderNeutral, HeaderNeutralProps, HeaderDivider } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { MIcon } from '../../Icon';
import { Button } from '../../Button';
import { ApplicationNumber } from '../../Application-number';
import { useStyletron } from '../../../Themes';

import SettingsContainer from './components/SettingsContainer';
import PWBAppSwitcherWrapper from './components/PWBAppSwitcherWrapper';
import apps from '../../AppSwitcher/storybook/pwb-nav-data';

import './styles/DFR.scss';

export default {
  title: 'EPO/HeaderNeutral/Variants',
  component: HeaderNeutral,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/y4uuRPB9gh8v8qxIVKr8Mt/branch/GHxUERk9wdzzukVJtyddH4/UI-kit-3.1---Next-(BETA)?type=design&node-id=5668-11578&mode=design&t=6gf4OP4Q5tpEieDX-0', // <-- paste here!
    },
  },
};

export const FormalitiesUseCase = ({ ...args }: HeaderNeutralProps) => {
  const [isFamilyCCDOpen, setIsFamilyCCDOpen] = React.useState(false);
  const [isOCROpen, setIsOCROpen] = React.useState(false);
  const [isTOCOpen, setIsTOCOpen] = React.useState(false);
  const [isRightLayoutDisplayed, setIsRightLayoutDisplayed] = React.useState(true);
  const [isLeftLayoutDisplayed, setIsLeftLayoutDisplayed] = React.useState(true);

  const [isSettingsEnabled, setIsSettingsEnabled] = React.useState(true);
  const [isAppSwitcherEnabled, setIsAppSwitcherEnabled] = React.useState(true);
  const [css]: any = useStyletron();

  const leftLayout = (
    <div className="d-flex align-items-center">
      <ApplicationNumber
        number="EP20177698"
        procedureType="EP"
        contextMenu={<Button className="ml-s h-auto p-xs" theme="toggle" iconBefore="more_vert" />}
      />
      <HeaderDivider />
    </div>
  );

  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const items = [
    {
      id: 1,
      label: 'OCR',
      callback: () => {
        setIsOCROpen(!isOCROpen);
        console.log('OCR dropdown called');
      },
    },
    { id: 2, label: 'Family CCD', callback: () => setIsFamilyCCDOpen(!isFamilyCCDOpen) },
  ];

  const rightLayout = (
    <>
      <h2>EAPP - Reference to an Earlier Application Information</h2>
    </>
  );

  return (
    <>
      <HeaderNeutral
        {...args}
        tooltipProductLogo={'Formalities'}
        showProductLogoTooltipWhenViewportWidthHas={900}
        productLogo
        productLogoContainer={<MIcon icon="toolbar_position_top" size="var(--epods--icon-medium)" />}
        productName="Formalities"
        utilityConfigProps={{
          settings: {
            buttonProps: {
              isEnabled: isSettingsEnabled,
              tooltip: 'Storybook settings',
              dataProjectMatomoId: 'click-settings-project',
              onClick: (event) => {
                console.log('Settings clicked');
              },
            },
            sideCanvasProps: {
              title: 'Settings',
              container: SettingsContainer,
            },
          },
          appSwitcher: {
            buttonProps: {
              isEnabled: isAppSwitcherEnabled,
              tooltip: 'Storybook app switcher',
              dataProjectMatomoId: 'click-appSwitcher-project',
            },
            sideCanvasProps: {
              container: () => (
                <PWBAppSwitcherWrapper
                  apps={apps}
                  onStateChange={(newUserData) => {
                    console.log(newUserData);
                  }}
                  dragOverlayZIndex={1142}
                />
              ),
            },
          },
        }}
        leftLayoutClassname={css({ width: '30%', display: 'flex', alignItems: 'center' })}
        leftLayout={isLeftLayoutDisplayed ? leftLayout : null}
        rightLayoutClassname={css({ width: '70%', display: 'flex', alignItems: 'center' })}
        rightLayout={isRightLayoutDisplayed ? rightLayout : null}
      />
      <div>
        <p className="text-bold">Status</p>
        <p>Family CCD is {isFamilyCCDOpen ? 'open' : 'closed'}</p>
        <p>OCR panel is {isOCROpen ? 'open' : 'closed'}</p>
        <p className="text-bold">Change the state show/hide Header elements</p>
        <div>
          <Button
            theme="toggle"
            isSelected={isLeftLayoutDisplayed}
            onClick={() => {
              setIsLeftLayoutDisplayed(!isLeftLayoutDisplayed);
            }}
            iconBefore={isLeftLayoutDisplayed ? 'visibility_off' : 'visibility'}
            style={{
              marginRight: 'var(--epods--space-inset-m)',
            }}
          >
            {isLeftLayoutDisplayed ? 'Hide Left Layout' : 'Show Left Layout'}
          </Button>
          <Button
            theme="toggle"
            isSelected={isRightLayoutDisplayed}
            onClick={() => {
              setIsRightLayoutDisplayed(!isRightLayoutDisplayed);
            }}
            iconBefore={isSettingsEnabled ? 'visibility_off' : 'visibility'}
            style={{
              marginRight: 'var(--epods--space-inset-m)',
            }}
          >
            {isRightLayoutDisplayed ? 'Hide Right Layout' : 'Show Right Layout'}
          </Button>
        </div>
        <hr></hr>
        <div>
          <Button
            theme="toggle"
            isSelected={isSettingsEnabled}
            onClick={() => {
              setIsSettingsEnabled(!isSettingsEnabled);
            }}
            iconBefore={isSettingsEnabled ? 'visibility_off' : 'visibility'}
            style={{
              marginRight: 'var(--epods--space-inset-m)',
            }}
          >
            {isSettingsEnabled ? 'Hide Settings button' : 'Show Settings button'}
          </Button>
          <Button
            theme="toggle"
            isSelected={isAppSwitcherEnabled}
            onClick={() => {
              setIsAppSwitcherEnabled(!isAppSwitcherEnabled);
            }}
            iconBefore={isAppSwitcherEnabled ? 'visibility_off' : 'visibility'}
            style={{
              marginRight: 'var(--epods--space-inset-m)',
            }}
          >
            {isAppSwitcherEnabled ? 'Hide App switcher button' : 'Show App switcher button'}
          </Button>
        </div>
      </div>
    </>
  );
};
