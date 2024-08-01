import React from 'react';

import { FormCard, FormCardHeader, FormCardItemLabel, FormCardItemValue, FormCardList } from '../FormCard';
import { Toggle } from '@epo/epods-react-components/src/Components/Toggle';
import { useStyletron } from '@epo/epods-react-components/src/Themes';

export default {
  title: 'Information/FormCard',
  component: FormCard,
  argTypes: {},
};

export const List = () => {
  const [css] = useStyletron();
  return (
    <>
      <style>
        {`:where(div[mode="list"] dd) {
    grid-row: 2;
}`}
      </style>
      <FormCard mode="list">
        <FormCardHeader headerIcon="home" headerCardNumber={1} mode="list">
          First card
        </FormCardHeader>
        <FormCardList mode="list">
          <FormCardItemLabel>Item 01</FormCardItemLabel>
          <FormCardItemValue>Form Card Item Value</FormCardItemValue>
          <FormCardItemLabel>Form Card Item Label 01</FormCardItemLabel>
          <FormCardItemValue>Form Card Item Value</FormCardItemValue>
          <FormCardItemLabel>Form Card Item Label 01</FormCardItemLabel>
          <FormCardItemValue>Form Card Item Value</FormCardItemValue>
          <FormCardItemLabel>Form Card Item Label 01</FormCardItemLabel>
          <FormCardItemValue>Form Card Item Value</FormCardItemValue>
          <FormCardItemLabel>Form Card Item Label 01</FormCardItemLabel>
          <FormCardItemValue>Form Card Item Value</FormCardItemValue>
        </FormCardList>
      </FormCard>
    </>
  );
};
