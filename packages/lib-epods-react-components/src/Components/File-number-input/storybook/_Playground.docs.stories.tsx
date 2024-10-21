import React from 'react';

import { FileNumberInput, FileNumberInputProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { Button } from '../../Button';
import { Input } from '../../Input';

export default {
  title: 'EPO/FileNumberInput',
  component: FileNumberInput,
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

export const PlaygroundLite = ({ ...args }: FileNumberInputProps) => {
  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const [result, setResult] = React.useState('');
  const [dValue, setdValue] = React.useState('');

  const menuItems = [
    {
      id: 'open-in-new-tab',
      label: 'Open in new tab',
      icon: 'open_in_new',
      onItemSelect: () => console.log('open in new selected'),
      closeOnSelect: true,
    },
    { id: 'open-in-disabled', label: 'Open in:', icon: 'apps', disabled: true },
    { id: 'ansera', label: 'Ansera', href: '//www.example.com/ansera', closeOnSelect: true },
    {
      id: 'dfr',
      label: 'DFR',
      href: '//www.example.com/dfr',
      onItemSelect: () => console.log('DFR selected'),
      closeOnSelect: true,
    },
  ];

  return (
    <div className="p-m xxd-flex" style={{ height: '400px', zIndex: 2 }}>
      <FileNumberInput
        {...args}
        dossiers={dossiers}
        inputPlaceholder="Enter number"
        actionButtonTooltip="Open"
        defaultValue={dValue}
        onItemSelect={(item) => {
          console.log('item selected', item);
          setResult(item + ' was selected by selecting an item');
          setdValue('');
        }}
        onInputSelect={(item) => {
          console.log('input selected', item);
          setResult(item + ' was selected from input');
          setdValue('');
        }}
        onButtonClick={(item) => {
          console.log('input selected', item);
          setResult(item + ' was selected by clicking on action button');
          setdValue('');
        }}
        enableContextMenu
        contextMenuItems={menuItems}
        // inputWidth="499px"
        // size="compact"
      />
      <div>{result ? <p className="ml-m">{result}</p> : null}</div>
    </div>
  );
};
