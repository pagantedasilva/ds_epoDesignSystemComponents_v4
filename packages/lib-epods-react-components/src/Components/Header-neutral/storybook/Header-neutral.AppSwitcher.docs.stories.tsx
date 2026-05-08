import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { HeaderNeutral, ProjectData } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import TestIcon from '../../AppSwitcher/storybook/test-icon.svg';
import { MIcon } from '../../Icon';
import { AppSwitcher } from '../..';
import { ActiveSideCanvas } from '../types';

export default {
  title: 'EPO/HeaderNeutral/Variants',
  component: HeaderNeutral,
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

const AppSwitcherContainer = () => {
  const applications: ProjectData[] = [
    {
      id: 1,
      label: 'Ansera',
      icon: 'ansera_logo',
      url: 'https://batavia.internal.epo.org/ansera/app/#/application/',
      iconSource: 'ICON',
    },
    {
      id: 2,
      label: 'Added matter check',
      icon: 'added_matter_check',
      url: 'https://batavia.internal.epo.org/123check/123check-ui-master/',
      iconSource: 'ICON',
    },
    {
      id: 3,
      label: 'BMCD',
      icon: 'BMCD_logo',
      url: '',
      iconSource: 'ICON',
    },
    {
      id: 4,
      label: 'Classera',
      icon: 'classera_logo',
      url: 'https://batavia.internal.epo.org/ansera/app/?app-mode=classification#/application/',
      iconSource: 'ICON',
    },
    {
      id: 5,
      label: 'DFR',
      icon: 'dfr',
      url: 'https://batavia.internal.epo.org/digital-file-repository/digital-file-repository-frontend-prod/',
      iconSource: 'ICON',
    },
    {
      id: 6,
      label: 'OPUS',
      icon: 'OPUS_logo',
      url: '',
      iconSource: 'ICON',
    },
    {
      id: 7,
      label: 'Task manager',
      icon: 'task_management_logo',
      url: 'https://batavia.internal.epo.org/inbox-prod/inbox/tasks',
      iconSource: 'ICON',
    },
    {
      id: 8,
      label: 'Dossier portfolio',
      icon: 'dossier_portfolio_logo',
      url: 'https://batavia.internal.epo.org/inbox-prod/inbox/dossier-portfolio',
      iconSource: 'ICON',
    },
    {
      id: 13,
      label: 'App With Unknown Icon Source',
      icon: `UnknownIcon`,
      url: '',
      iconSource: 'ICON',
    },
    {
      id: 14,
      label: 'Custom icon project',
      icon: 'TestIcon',
      url: '',
      iconSource: 'SVG',
    },
  ];

  const SVG_ICONS: Record<string, string> = {
    TestIcon: TestIcon,
  };

  // event handlers
  const handleOnClick = (event, id: string) => {
    console.log('handleOnClick: ', { id, event });
  };

  const handleOnKeyDown = (event, id: string) => {
    console.log('handleOnKeyDown: ', { id, event });
  };

  const handleOnTouchStart = (event: any, id: string) => {
    console.log('handleOnTouchStart: ', { id, event });
  };

  const eventHandlers = {
    onClick: handleOnClick,
    onTouchStart: handleOnTouchStart,
    onKeyDown: handleOnKeyDown,
  };

  return (
    <AppSwitcher
      applications={applications}
      iconography={SVG_ICONS}
      eventHandlers={eventHandlers}
      onStateChange={(newUserData) => {
        console.log(newUserData);
      }}
      dragOverlayZIndex={1142}
    />
  );
};

export const AppSwitcherCustomApps = () => {
  return (
    <HeaderNeutral
      productLogo
      tooltipProductLogo="Product Name"
      productLogoContainer={<MIcon icon="toolbar_position_top" size="medium" />}
      productName="Product Name"
      utilityConfigProps={{
        [ActiveSideCanvas.APP_SWITCHER]: {
          buttonProps: {
            isEnabled: true,
            tooltip: { open: 'close app switcher', close: 'open app switcher' },
            dataProjectMatomoId: 'click-appSwitcher-project',
          },
          sideCanvasProps: {
            container: AppSwitcherContainer,
          },
        },
      }}
    />
  );
};
