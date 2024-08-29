import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { RoleIndicator, RoleIndicatorProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { Button } from '../../Button';
import { css } from '@storybook/theming';
import { useStyletron } from 'styletron-react';

export default {
  title: 'EPO/RoleIndicator',
  component: RoleIndicator,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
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

export const PlaygroundLite = ({ ...args }: any) => {
  const [signal, setSignal] = React.useState(false);
  const [css] = useStyletron();
  return (
    <>
      <div className="m-s mb-l p-m d-flex align-items-center resizable-x border border-info border-dashed rounded overflow-hidden">
        <RoleIndicator
          {...args}
          truncateOnSignal={signal}
          className={css({ minWidth: '80px', maxWidth: '150px' }) + ' pr-s2 '}
        ></RoleIndicator>
        <RoleIndicator
          {...args}
          truncateOnSignal={signal}
          className={css({ minWidth: '80px', maxWidth: '150px' }) + ' pr-s2 '}
        ></RoleIndicator>
        <RoleIndicator
          {...args}
          truncateOnSignal={signal}
          className={css({ minWidth: '80px', maxWidth: '150px' }) + ' pr-s2 '}
        ></RoleIndicator>
      </div>
      <div className="m-s mb-l p-m d-inl ine-flex align-items-center resizable-x border border-info border-dashed rounded">
        <RoleIndicator {...args} name="JuanAntonio surname01 surname02" truncateOnSignal={signal}></RoleIndicator>
      </div>
      {args.truncateOnSignal && (
        <Button
          className="ml-s"
          theme="secondary"
          onClick={(e) => {
            setSignal(e);
          }}
        >
          Send signal
        </Button>
      )}
    </>
  );
};
