import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { RoleIndicator, RoleIndicatorProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { Button } from '../../Button';
import { useStyletron } from 'styletron-react';
import { Container } from '../../../Lib/Container';

export default {
  title: 'EPO/RoleIndicator',
  component: RoleIndicator,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ name, ...args }: any) => {
  const [signal, setSignal] = React.useState(false);
  const [onlyAvatar, setonlyAvatar] = React.useState(name);
  const [css] = useStyletron();
  return (
    <>
      <RoleIndicator
        id="epo-role"
        data-testId="role-default"
        name="Jane Doe"
        code="JD"
        onlyAvatar={false}
      ></RoleIndicator>
    </>
  );
};
