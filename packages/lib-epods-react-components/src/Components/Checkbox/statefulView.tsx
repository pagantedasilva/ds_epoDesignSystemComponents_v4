import React from 'react';
import { StatefulCheckbox } from 'baseui/checkbox';
import { BaseProvider } from 'baseui';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc';
import { overrides } from './overrides';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { useStyletron } from '../../Themes';

type EpoType = IDummyProps & withPermissionsProps;
export const SfView = (props: EpoType) => {
  const dataProps: any = { ...props };
  const dataAria: any = { ...props };
  const [, theme] = useStyletron();

  Object.keys(dataProps).forEach(function (key, _index) {
    if (!key.startsWith('data-')) {
      delete dataProps[key]; // TODO: refactor delete()
    }
  });

  Object.keys(dataAria).forEach(function (key, _index) {
    if (!key.startsWith('aria-')) {
      delete dataAria[key]; // TODO: refactor delete()
    }
  });

  return (
    <BaseProvider theme={Theme}>
      <StatefulCheckbox {...props} overrides={overrides(props, dataAria, dataProps, theme)} />
    </BaseProvider>
  );
};
