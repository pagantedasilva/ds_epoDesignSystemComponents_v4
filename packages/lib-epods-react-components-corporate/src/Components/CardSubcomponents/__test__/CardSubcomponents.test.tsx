import { cleanup, render } from '@testing-library/react';
import React from 'react';

import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { CardInformationSubcomponent } from '../Information';
import { CardTextSubcomponent } from '../Text';
import { CardTitleSubcomponent } from '../Title';

describe('CardInformation subcomponent', () => {
  const CardInformationtWithThemeDefault = wrappedWithTheme(
    <CardInformationSubcomponent data-testid="epo-card-information" />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<CardInformationtWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<CardInformationtWithThemeDefault />);
    expect(getByTestId('epo-card-information')).toMatchSnapshot();
  });

  test('is rendered with react node body', () => {
    const CardInfoWithNode = wrappedWithTheme(
      <CardInformationSubcomponent data-testid="epo-card-react-node">
        <div>19.11.2023</div>
      </CardInformationSubcomponent>
    );
    const cardInfoWithNodeRender = render(<CardInfoWithNode />);
    expect(cardInfoWithNodeRender.getByTestId('epo-card-react-node')).toMatchSnapshot();
    expect(cardInfoWithNodeRender.getByText(/19.11.2023/i).textContent).toBe('19.11.2023');
  });
});

describe('CardText subcomponent', () => {
  const CardTextWithThemeDefault = wrappedWithTheme(<CardTextSubcomponent data-testid="epo-card-text" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<CardTextWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<CardTextWithThemeDefault />);
    expect(getByTestId('epo-card-text')).toMatchSnapshot();
  });

  test('is rendered with react node body', () => {
    const CardTextWithNode = wrappedWithTheme(
      <CardTextSubcomponent data-testid="epo-card-react-node">
        Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...
      </CardTextSubcomponent>
    );
    const cardTextWithNodeRender = render(<CardTextWithNode />);
    expect(cardTextWithNodeRender.getByTestId('epo-card-react-node')).toMatchSnapshot();
    expect(
      cardTextWithNodeRender.getByText(
        /Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the .../i
      ).textContent
    ).toBe('Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...');
  });
});

describe('CardTitle subcomponent', () => {
  const CardTitleWithThemeDefault = wrappedWithTheme(
    <CardTitleSubcomponent data-testid="epo-card-title">Title</CardTitleSubcomponent>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<CardTitleWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<CardTitleWithThemeDefault />);
    expect(getByTestId('epo-card-title')).toMatchSnapshot();
  });

  test('is rendered with react node body', () => {
    const CardTtitleWithNode = wrappedWithTheme(
      <CardTitleSubcomponent data-testid="epo-card-react-node">Report on e-GCC meeting</CardTitleSubcomponent>
    );
    const cardTtitleWithNodeRender = render(<CardTtitleWithNode />);
    expect(cardTtitleWithNodeRender.getByTestId('epo-card-react-node')).toMatchSnapshot();
    expect(cardTtitleWithNodeRender.getByText(/Report on e-GCC meeting/i).textContent).toBe('Report on e-GCC meeting');
  });
});
