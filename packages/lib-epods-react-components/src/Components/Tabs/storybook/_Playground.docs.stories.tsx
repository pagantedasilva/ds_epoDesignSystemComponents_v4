import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { OpenInNew } from '../../../Icons/OpenInNew';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Tab } from '../../Tab';
import { Paragraph } from '../../Typography';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { IPropTypes, Tabs } from './TabsMotionDoc';
import { MIcon } from '../../Icon';

export default {
  title: 'Navigation/Tabs',
  component: Tabs,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = (args: IPropTypes) => {
  return (
    <div style={{ width: '600px' }}>
      <Tabs data-testid="epo-tabs" initTab={9} arrows>
        <Tab title="First">Content 1</Tab>
        <Tab title="Second">Content 2</Tab>
        <Tab title="Third">Content 3</Tab>
        <Tab title="Forth">Content 4</Tab>
        <Tab title="Fifth">Content 5</Tab>
        <Tab title="Sixth">Content 6</Tab>
        <Tab title="Seventh">Content 7</Tab>
        <Tab title="Eighth">Content 8</Tab>
        <Tab title="Ninth">Content 9</Tab>
        <Tab title="Tenth">Content 10</Tab>
        <Tab title="Eleventh">Content 11</Tab>
        <Tab title="Twelfth">Content 12</Tab>
        <Tab title="Thirteenth">Content 13</Tab>
        <Tab title="Fourteenth">Content 14</Tab>
        <Tab title="Fifteenth">Content 15</Tab>
        <Tab title="Sixteenth">Content 16</Tab>
        <Tab title="Seventeenth">Content 17</Tab>
      </Tabs>
    </div>
  );
};
