import React from 'react';

import { View } from './view';
import { IDummyProps } from './types';
import EventHandlerProvider from '../../Lib/EventHandlerManager';

export type AppSwitcherProps = IDummyProps;

export const AppSwitcher = (props: AppSwitcherProps) => {
  return (
    <EventHandlerProvider eventHandlers={props.eventHandlers ?? {}}>
      <View {...props} />
    </EventHandlerProvider>
  );
};
