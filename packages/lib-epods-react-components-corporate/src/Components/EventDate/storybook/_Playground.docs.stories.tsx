import React from 'react';
import { EventDate } from '../index';
import { EventDateProps, EVENT_DATE_TYPES, EVENT_DATE_VARIANTS } from '../types';
import { baseArgTypes } from './config/argTypes';

export default {
  title: 'Information/EventDate',
  component: EventDate,
  argTypes: {
    ...baseArgTypes,
  },
};

const Template = (args: EventDateProps) => <EventDate {...args} />;

export const _Playground = Template.bind({});
_Playground.args = {
  variant: EVENT_DATE_VARIANTS.simple,
  type: EVENT_DATE_TYPES.date,
  month: 'JUN',
  date: '25',
  startMonth: 'JUN',
  endMonth: 'SEP',
  startDate: '25',
  endDate: '15',
};
