import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { P, C5, C6, C5s, Caption, H1, H2, H3, H4, H5, H6, Label, Paragraph, BaseParagraph, Truncated } from '../';
import { variantStyles } from '../styles';

describe('Typography with no props', () => {
  const TypographyComponent = wrappedWithTheme(
    <div className="m-l p-l">
      <Label>Source sans pro</Label>
      <Paragraph>
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
      <Caption>Neutral typography</Caption>
      <hr />
      <H1>Header 1</H1>
      <H2>Header 2</H2>
      <H3>Header 3</H3>
      <H4>Header 4</H4>
      <H5>Header 5</H5>
      <H6>Header 6</H6>
      <C5>C5</C5>
      <C5s>C5s</C5s>
      <C6>C6</C6>
      <P>P</P>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-label']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-paragraph']")).toBeInTheDocument();
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();
    expect(container.querySelector('hr')).toBeInTheDocument();
    expect(container.querySelector("h1[data-epo*='epo-h1']")).toBeInTheDocument();
    expect(container.querySelector("h2[data-epo*='epo-h2']")).toBeInTheDocument();
    expect(container.querySelector("h3[data-epo*='epo-h3']")).toBeInTheDocument();
    expect(container.querySelector("h4[data-epo*='epo-h4']")).toBeInTheDocument();
    expect(container.querySelector("h5[data-epo*='epo-h5']")).toBeInTheDocument();
    expect(container.querySelector("h6[data-epo*='epo-h6']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-p']")).toBeInTheDocument();

    screen.getByText('Source sans pro');
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
    screen.getByText('Neutral typography');
    screen.getByText('Header 1');
    screen.getByText('Header 2');
    screen.getByText('Header 3');
    screen.getByText('Header 4');
    screen.getByText('Header 5');
    screen.getByText('Header 6');
    screen.getByText('C5');
    screen.getByText('C5s');
    screen.getByText('C6');
    screen.getByText('P');
  });

  test('headings rendered with correct styles', () => {
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("h1[data-epo*='epo-h1']")).toHaveStyle(variantStyles.H1);
    expect(container.querySelector("h2[data-epo*='epo-h2']")).toHaveStyle(variantStyles.H2);
    expect(container.querySelector("h3[data-epo*='epo-h3']")).toHaveStyle(variantStyles.H3);
    expect(container.querySelector("h4[data-epo*='epo-h4']")).toHaveStyle(variantStyles.H4);
    expect(container.querySelector("h5[data-epo*='epo-h5']")).toHaveStyle(variantStyles.H5);
    expect(container.querySelector("h6[data-epo*='epo-h6']")).toHaveStyle(variantStyles.H6);
    expect(container.querySelector("p[data-epo*='epo-p']")).toHaveStyle(variantStyles.P);
  });
});

describe('Typography with size variation - mini', () => {
  const TypographyComponent = wrappedWithTheme(
    <div className="m-l p-l">
      <Label size="mini">Source sans pro</Label>
      <Paragraph size="mini">
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
      <Caption size="mini">Neutral typography</Caption>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-label']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-paragraph']")).toBeInTheDocument();
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();

    screen.getByText('Source sans pro');
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
    screen.getByText('Neutral typography');
  });
});

describe('Typography with size variation - compact', () => {
  const TypographyComponent = wrappedWithTheme(
    <div className="m-l p-l">
      <Label size="compact">Source sans pro</Label>
      <Paragraph size="compact">
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
      <Caption size="compact">Neutral typography</Caption>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-label']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-paragraph']")).toBeInTheDocument();
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();

    screen.getByText('Source sans pro');
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
    screen.getByText('Neutral typography');
  });
});

describe('Typography with size variation - default', () => {
  const TypographyComponent = wrappedWithTheme(
    <div className="m-l p-l">
      <Label size="default">Source sans pro</Label>
      <Paragraph size="default">
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
      <Caption size="default">Neutral typography</Caption>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-label']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-paragraph']")).toBeInTheDocument();
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();

    screen.getByText('Source sans pro');
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
    screen.getByText('Neutral typography');
  });
});

describe('Typography with size variation - large', () => {
  const TypographyComponent = wrappedWithTheme(
    <div className="m-l p-l">
      <Label size="large">Source sans pro</Label>
      <Paragraph size="large">
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
      <Caption size="large">Neutral typography</Caption>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-label']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-paragraph']")).toBeInTheDocument();
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();

    screen.getByText('Source sans pro');
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
    screen.getByText('Neutral typography');
  });
});

describe('Typography with classnames', () => {
  const TypographyComponent = wrappedWithTheme(
    <div className="m-l p-l">
      <Label>Source sans pro</Label>
      <Paragraph>
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
      <Caption>Neutral typography</Caption>
      <hr />
      <H1 className="h1">Header 1</H1>
      <H2 className="h2">Header 2</H2>
      <H3 className="h3">Header 3</H3>
      <H4 className="h4">Header 4</H4>
      <H5 className="h5">Header 5</H5>
      <H6 className="h6">Header 6</H6>
      <C5 className="C5">C5</C5>
      <C5s className="C5s">C5s</C5s>
      <C6 className="C6">C6</C6>
      <P className="P">P</P>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-label']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-paragraph']")).toBeInTheDocument();
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();
    expect(container.querySelector('hr')).toBeInTheDocument();
    expect(container.querySelector('h1.h1')).toBeInTheDocument();
    expect(container.querySelector('h2.h2')).toBeInTheDocument();
    expect(container.querySelector('h3.h3')).toBeInTheDocument();
    expect(container.querySelector('h4.h4')).toBeInTheDocument();
    expect(container.querySelector('h5.h5')).toBeInTheDocument();
    expect(container.querySelector('h6.h6')).toBeInTheDocument();
    expect(container.querySelector('p.C5')).toBeInTheDocument();
    expect(container.querySelector('p.C5s')).toBeInTheDocument();
    expect(container.querySelector('p.C6')).toBeInTheDocument();
    expect(container.querySelector('p.P')).toBeInTheDocument();

    screen.getByText('Source sans pro');
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
    screen.getByText('Neutral typography');
    screen.getByText('Header 1');
    screen.getByText('Header 2');
    screen.getByText('Header 3');
    screen.getByText('Header 4');
    screen.getByText('Header 5');
    screen.getByText('Header 6');
    screen.getByText('C5');
    screen.getByText('C5s');
    screen.getByText('C6');
    screen.getByText('P');
  });
});

describe('Typography with limitWidth as true', () => {
  const TypographyComponent = wrappedWithTheme(
    <div className="m-l p-l">
      <Label>Source sans pro</Label>
      <Paragraph>
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
      <Caption>Neutral typography</Caption>
      <hr />
      <H1>Header 1</H1>
      <H2>Header 2</H2>
      <H3>Header 3</H3>
      <H4>Header 4</H4>
      <H5>Header 5</H5>
      <H6>Header 6</H6>
      <C5 limitWidth={true}>C5</C5>
      <C5s limitWidth={true}>C5s</C5s>
      <C6 limitWidth={true}>C6</C6>
      <P limitWidth={true}>P</P>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-label']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-paragraph']")).toBeInTheDocument();
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();
    expect(container.querySelector('hr')).toBeInTheDocument();
    expect(container.querySelector("h1[data-epo*='epo-h1']")).toBeInTheDocument();
    expect(container.querySelector("h2[data-epo*='epo-h2']")).toBeInTheDocument();
    expect(container.querySelector("h3[data-epo*='epo-h3']")).toBeInTheDocument();
    expect(container.querySelector("h4[data-epo*='epo-h4']")).toBeInTheDocument();
    expect(container.querySelector("h5[data-epo*='epo-h5']")).toBeInTheDocument();
    expect(container.querySelector("h6[data-epo*='epo-h6']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-p']")).toBeInTheDocument();

    screen.getByText('Source sans pro');
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
    screen.getByText('Neutral typography');
    screen.getByText('Header 1');
    screen.getByText('Header 2');
    screen.getByText('Header 3');
    screen.getByText('Header 4');
    screen.getByText('Header 5');
    screen.getByText('Header 6');
    screen.getByText('C5');
    screen.getByText('C5s');
    screen.getByText('C6');
    screen.getByText('P');
  });
});

describe('Typography with limitWidth as false', () => {
  const TypographyComponent = wrappedWithTheme(
    <div className="m-l p-l">
      <Label>Source sans pro</Label>
      <Paragraph>
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
      <Caption>Neutral typography</Caption>
      <hr />
      <H1 className="h1">Header 1</H1>
      <H2 className="h2">Header 2</H2>
      <H3 className="h3">Header 3</H3>
      <H4 className="h4">Header 4</H4>
      <H5 className="h5">Header 5</H5>
      <H6 className="h6">Header 6</H6>
      <C5 limitWidth={false}>C5</C5>
      <C5s limitWidth={false}>C5s</C5s>
      <C6 limitWidth={false}>C6</C6>
      <P limitWidth={false}>P</P>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-label']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-paragraph']")).toBeInTheDocument();
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();
    expect(container.querySelector('hr')).toBeInTheDocument();
    expect(container.querySelector("h1[data-epo*='epo-h1']")).toBeInTheDocument();
    expect(container.querySelector("h2[data-epo*='epo-h2']")).toBeInTheDocument();
    expect(container.querySelector("h3[data-epo*='epo-h3']")).toBeInTheDocument();
    expect(container.querySelector("h4[data-epo*='epo-h4']")).toBeInTheDocument();
    expect(container.querySelector("h5[data-epo*='epo-h5']")).toBeInTheDocument();
    expect(container.querySelector("h6[data-epo*='epo-h6']")).toBeInTheDocument();
    expect(container.querySelector("p[data-epo*='epo-p']")).toBeInTheDocument();

    screen.getByText('Source sans pro');
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
    screen.getByText('Neutral typography');
    screen.getByText('Header 1');
    screen.getByText('Header 2');
    screen.getByText('Header 3');
    screen.getByText('Header 4');
    screen.getByText('Header 5');
    screen.getByText('Header 6');
    screen.getByText('C5');
    screen.getByText('C5s');
    screen.getByText('C6');
    screen.getByText('P');
  });
});

describe('BaseParagraph with different prop combinations', () => {
  const TypographyComponent = wrappedWithTheme(
    <div className="m-l p-l">
      <BaseParagraph styles="P">Base Paragraph with P style</BaseParagraph>
      <BaseParagraph styles="C5">Base Paragraph with C5 style</BaseParagraph>
      <BaseParagraph styles="C5s">Base Paragraph with C5s style</BaseParagraph>
      <BaseParagraph styles="C6">Base Paragraph with C6 style</BaseParagraph>

      <BaseParagraph styles="P" limitWidth={true}>
        Base Paragraph with P style
      </BaseParagraph>
      <BaseParagraph styles="C5" limitWidth={false}>
        Base Paragraph with P style
      </BaseParagraph>

      <BaseParagraph className="base" styles="C5" limitWidth={false}>
        Base Paragraph with P style
      </BaseParagraph>
    </div>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TypographyComponent />);
    const items = container.getElementsByTagName('p');
    expect(items).toHaveLength(7);
  });

  test('BaseParagraph with styles, limitWidth and class', () => {
    const TypographyComponent = wrappedWithTheme(
      <BaseParagraph styles="P" limitWidth={true} className="baseClass">
        Base Paragraph with P style
      </BaseParagraph>
    );
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector('p.baseClass')).toBeInTheDocument();
    screen.getByText('Base Paragraph with P style');
  });

  test('h1 with limitwidth and class', () => {
    const TypographyComponent = wrappedWithTheme(
      <H1 limitWidth={true} className="baseClass">
        H1 style
      </H1>
    );
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector('h1.baseClass')).toBeInTheDocument();
    screen.getByText('H1 style');
  });

  test('Paragraph with truncate, columnCount, columnWidth', () => {
    const TypographyComponent = wrappedWithTheme(
      <Paragraph truncate={true} columnCount={3} columnWidth={100} limitWidth={true}>
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
    );
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-paragraph-40x']")).toBeInTheDocument();
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
  });

  test('is rendered Label', () => {
    const TypographyComponent = wrappedWithTheme(
      <Label truncate={true} limitWidth={true}>
        Label Example
      </Label>
    );
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-label']")).toBeInTheDocument();
    screen.getByText('Label Example');
  });

  test('is rendered Caption', () => {
    const TypographyComponent = wrappedWithTheme(
      <Caption truncate={true} limitWidth>
        Caption Example
      </Caption>
    );
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();
    screen.getByText('Caption Example');
  });

  test('is rendered Paragraph with truncate false', () => {
    const TypographyComponent = wrappedWithTheme(
      <Paragraph truncate={false} columnCount={3} columnWidth={100}>
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
    );
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("p[data-epo*='epo-paragraph-40x']")).toBeInTheDocument();
    screen.getByText(
      "Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans."
    );
  });

  test('is rendered Label with truncate false', () => {
    const TypographyComponent = wrappedWithTheme(
      <Label truncate={false} limitWidth $as="a">
        Label Example
      </Label>
    );
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("a[data-epo*='epo-label']")).toBeInTheDocument();
    screen.getByText('Label Example');
  });

  test('is rendered Caption with truncate false', () => {
    const TypographyComponent = wrappedWithTheme(
      <Caption truncate={false} limitWidth>
        Caption Example
      </Caption>
    );
    const { container } = render(<TypographyComponent />);
    expect(container.querySelector("span[data-epo*='epo-caption']")).toBeInTheDocument();
    screen.getByText('Caption Example');
  });
});

describe('Typography observeContentSubtree integration', () => {
  const originalResizeObserver = globalThis.ResizeObserver;
  const originalMutationObserver = globalThis.MutationObserver;

  beforeEach(() => {
    jest.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((...args: unknown[]): number => {
      const cb = args[0] as FrameRequestCallback;
      cb(0);
      return 1;
    });
    jest.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    Object.defineProperty(globalThis, 'ResizeObserver', {
      configurable: true,
      writable: true,
      value: originalResizeObserver,
    });
    Object.defineProperty(globalThis, 'MutationObserver', {
      configurable: true,
      writable: true,
      value: originalMutationObserver,
    });
  });

  test('passes subtree=true when observeContentSubtree is enabled', () => {
    const mutationObserve = jest.fn();

    class ResizeObserverMock {
      observe = jest.fn();
      disconnect = jest.fn();
    }

    class MutationObserverMock {
      observe = mutationObserve;
      disconnect = jest.fn();
    }

    Object.defineProperty(globalThis, 'ResizeObserver', {
      configurable: true,
      writable: true,
      value: ResizeObserverMock,
    });
    Object.defineProperty(globalThis, 'MutationObserver', {
      configurable: true,
      writable: true,
      value: MutationObserverMock,
    });

    const Component = wrappedWithTheme(
      <Caption truncate observeContent observeContentSubtree>
        Caption subtree
      </Caption>
    );

    const { container } = render(<Component />);
    const target = container.querySelector("span[data-epo*='epo-caption']");
    expect(target).toBeInTheDocument();
    expect(mutationObserve).toHaveBeenCalledWith(target, { childList: true, characterData: true, subtree: true });
  });

  test('uses subtree=false by default when observeContentSubtree is not provided', () => {
    const mutationObserve = jest.fn();

    class ResizeObserverMock {
      observe = jest.fn();
      disconnect = jest.fn();
    }

    class MutationObserverMock {
      observe = mutationObserve;
      disconnect = jest.fn();
    }

    Object.defineProperty(globalThis, 'ResizeObserver', {
      configurable: true,
      writable: true,
      value: ResizeObserverMock,
    });
    Object.defineProperty(globalThis, 'MutationObserver', {
      configurable: true,
      writable: true,
      value: MutationObserverMock,
    });

    const Component = wrappedWithTheme(<Truncated observeContent>Truncated default subtree</Truncated>);
    const { container } = render(<Component />);
    const target = container.querySelector("span[data-epo*='epo-span']");
    expect(target).toBeInTheDocument();
    expect(mutationObserve).toHaveBeenCalledWith(target, { childList: true, characterData: true, subtree: false });
  });
});
