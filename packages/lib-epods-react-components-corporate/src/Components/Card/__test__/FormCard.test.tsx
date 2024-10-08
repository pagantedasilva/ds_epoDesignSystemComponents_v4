import { cleanup, render } from '@testing-library/react';
import React from 'react';

import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { FormCard, FormCardHeader, FormCardItemLabel, FormCardItemValue, FormCardList } from '../FormCard';

describe('FormCard component', () => {
  const FormCardWithThemeDefault = wrappedWithTheme(<FormCard data-testid="epo-formcard" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<FormCardWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<FormCardWithThemeDefault />);
    expect(getByTestId('epo-formcard')).toMatchSnapshot();
  });

  test('is rendered as grid', () => {
    const { getByTestId } = render(
      <FormCard className="mb-m" data-testid="epo-formcard-grid">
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
    expect(getByTestId('epo-formcard-grid')).toMatchSnapshot();
  });

  test('is rendered as list', () => {
    const { getByTestId } = render(
      <FormCard mode="list" data-testid="epo-formcard-list">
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
    );
    expect(getByTestId('epo-formcard-list')).toMatchSnapshot();
  });
});
