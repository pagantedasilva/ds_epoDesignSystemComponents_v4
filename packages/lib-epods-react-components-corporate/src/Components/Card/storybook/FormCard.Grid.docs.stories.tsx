// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import React from 'react';
import { FormCard, FormCardHeader, FormCardItemLabel, FormCardItemValue, FormCardList } from '../FormCard';

export default {
  title: 'Information/FormCard',
  component: FormCard,
  argTypes: {},
};

export const Grid = () => {
  return (
    <FormCard className="mb-m">
      <FormCardHeader headerIcon="home" headerCardNumber={1}>
        First card
      </FormCardHeader>
      <FormCardList>
        <FormCardItemLabel>Item 01</FormCardItemLabel>
        <FormCardItemValue>Form Card Item Value</FormCardItemValue>
        <FormCardItemLabel>Form Card Item Label 01</FormCardItemLabel>
        <FormCardItemValue>Form Card Item Value</FormCardItemValue>
      </FormCardList>
    </FormCard>
  );
};
