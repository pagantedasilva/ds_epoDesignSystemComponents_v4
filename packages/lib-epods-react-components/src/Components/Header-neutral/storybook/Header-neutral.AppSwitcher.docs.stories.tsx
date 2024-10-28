import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { HeaderNeutral, HeaderNeutralProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import TestIcon from '../../AppSwitcher/storybook/test-icon.svg';

export default {
  title: 'EPO/HeaderNeutral/Variants',
  component: HeaderNeutral,
  // argTypes: argTypes,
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

export const AppSwitcherCustomApps = () => {
  const projects: ProjectData[] = [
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
      id: 9,
      label: 'CKT',
      icon: `CKTLogo`,
      url: 'https://ckt.internal.epo.org/dashboard/index.htm',
      iconSource: 'SVG',
    },
    {
      id: 10,
      label: 'Service desk',
      icon: `EPOServicePortalLogo`,
      url: 'https://epoprod.service-now.com/sp',
      iconSource: 'SVG',
    },
    {
      id: 11,
      label: 'Smart way 2',
      icon: `Smartway2Logo`,
      url: 'https://epo.smartway2book.com/scheduler.aspx',
      iconSource: 'SVG',
    },
    {
      id: 12,
      label: 'Success Factors',
      icon: `SuccesFactorsLogo`,
      url: 'https://performancemanager5.successfactors.eu/saml2/Login?company=EPO&RelayState=/login%3Fcompany%3DEPO',
      iconSource: 'SVG',
    },
    {
      id: 13,
      label: 'EPyQUE',
      icon: `EPyQUELogo`,
      url: 'https://epyque.internal.epo.org/epyque/hub/',
      iconSource: 'SVG',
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
  return (
    <HeaderNeutral
      enableAppSwitcher={true}
      productName="Product Name"
      appSwitcherApplications={projects}
      appSwitcherIconography={SVG_ICONS}
      appSwitcherTitle="Apps and services"
    />
  );
};
