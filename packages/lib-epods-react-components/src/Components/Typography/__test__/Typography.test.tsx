import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import {
	P,
	C5,
	C6,
	C5s,
	Caption,
	H1,
	H2,
	H3,
	H4,
	H5,
	H6,
	Label,
	Paragraph,
	BaseParagraph
} from '../';


describe('Typography with no props', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<Label>Source sans pro</Label>
			<Paragraph>Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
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
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});


describe('Typography with size variation - mini', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<Label size="mini">Source sans pro</Label>
			<Paragraph size="mini">Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
			<Caption size="mini">Neutral typography</Caption>
			<hr />
			<H1>Header 1</H1>
			<H2>Header 2</H2>
			<H3>Header 3</H3>
			<H4>Header 4</H4>
			<H5>Header 5</H5>
			<H6>Header 6</H6>
			<C5 size="mini">C5</C5>
			<C5s size="mini">C5s</C5s>
			<C6 size="mini">C6</C6>
			<P size="mini">P</P>
		</div>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});

describe('Typography with size variation - compact', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<Label size="compact">Source sans pro</Label>
			<Paragraph size="compact">Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
			<Caption size="compact">Neutral typography</Caption>
			<hr />
			<H1>Header 1</H1>
			<H2>Header 2</H2>
			<H3>Header 3</H3>
			<H4>Header 4</H4>
			<H5>Header 5</H5>
			<H6>Header 6</H6>
			<C5 size="compact">C5</C5>
			<C5s size="compact">C5s</C5s>
			<C6 size="compact">C6</C6>
			<P size="compact">P</P>
		</div>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});

describe('Typography with size variation - default', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<Label size="default">Source sans pro</Label>
			<Paragraph size="default">Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
			<Caption size="default">Neutral typography</Caption>
			<hr />
			<H1>Header 1</H1>
			<H2>Header 2</H2>
			<H3>Header 3</H3>
			<H4>Header 4</H4>
			<H5>Header 5</H5>
			<H6>Header 6</H6>
			<C5 size="default">C5</C5>
			<C5s size="default">C5s</C5s>
			<C6 size="default">C6</C6>
			<P size="default">P</P>
		</div>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});

describe('Typography with size variation - large', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<Label size="large">Source sans pro</Label>
			<Paragraph size="large">Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
			<Caption size="large">Neutral typography</Caption>
			<hr />
			<H1>Header 1</H1>
			<H2>Header 2</H2>
			<H3>Header 3</H3>
			<H4>Header 4</H4>
			<H5>Header 5</H5>
			<H6>Header 6</H6>
			<C5 size="large">C5</C5>
			<C5s size="large">C5s</C5s>
			<C6 size="large">C6</C6>
			<P size="large">P</P>
		</div>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});

describe('Typography with classnames', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<Label>Source sans pro</Label>
			<Paragraph>Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
			<Caption>Neutral typography</Caption>
			<hr />
			<H1 className='h1'>Header 1</H1>
			<H2 className='h2'>Header 2</H2>
			<H3 className='h3'>Header 3</H3>
			<H4 className='h4'>Header 4</H4>
			<H5 className='h5'>Header 5</H5>
			<H6 className='h6'>Header 6</H6>
			<C5 className='C5'>C5</C5>
			<C5s className='C5s'>C5s</C5s>
			<C6 className='C6'>C6</C6>
			<P className='P'>P</P>
		</div>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});

describe('Typography with limitWidth as true', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<Label>Source sans pro</Label>
			<Paragraph>Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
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
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});

describe('Typography with limitWidth as false', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<Label>Source sans pro</Label>
			<Paragraph>Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
			<Caption>Neutral typography</Caption>
			<hr />
			<H1 className='h1'>Header 1</H1>
			<H2 className='h2'>Header 2</H2>
			<H3 className='h3'>Header 3</H3>
			<H4 className='h4'>Header 4</H4>
			<H5 className='h5'>Header 5</H5>
			<H6 className='h6'>Header 6</H6>
			<C5 limitWidth={false}>C5</C5>
			<C5s limitWidth={false}>C5s</C5s>
			<C6 limitWidth={false}>C6</C6>
			<P limitWidth={false}>P</P>
		</div>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});

describe('BaseParagraph', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<BaseParagraph styles="P">Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5">Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5s">Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C6">Base Paragraph with P style</BaseParagraph>

			<BaseParagraph styles="P" size='mini'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5" size='mini'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5s" size='mini'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C6" size='mini'>Base Paragraph with P style</BaseParagraph>

			<BaseParagraph styles="P" size='compact'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5" size='compact'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5s" size='compact'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C6" size='compact'>Base Paragraph with P style</BaseParagraph>

			<BaseParagraph styles="P" size='default'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5" size='default'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5s" size='default'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C6" size='default'>Base Paragraph with P style</BaseParagraph>

			<BaseParagraph styles="P" size='large'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5" size='large'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5s" size='large'>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C6" size='large'>Base Paragraph with P style</BaseParagraph>

			<BaseParagraph styles="P" limitWidth={true}>Base Paragraph with P style</BaseParagraph>
			<BaseParagraph styles="C5" limitWidth={false}>Base Paragraph with P style</BaseParagraph>

			<BaseParagraph className="base" styles="C5" limitWidth={false}>Base Paragraph with P style</BaseParagraph>

		</div>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});



describe('BaseParagraph 2', () => {


	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		const TypographyComponent = wrappedWithTheme(
			<BaseParagraph styles="P" size="mini" limitWidth={true} className="baseClass">Base Paragraph with P style</BaseParagraph>
		);
		render(<TypographyComponent />);

		BaseParagraph({ styles: "P", size: "mini", limitWidth: true, className: "baseClass" })
	});

	test('is rendered h1', () => {
		const TypographyComponent = wrappedWithTheme(
			<H1 size="mini" limitWidth={true} className="baseClass">H1 style</H1>
		);
		render(<TypographyComponent />);


	});

	test('is rendered h1 a', () => {
		const a = H1({ size: "mini", limitWidth: true, className: "baseClass" })
		console.log(a)
	});


	test('is rendered Paragraph', () => {
		const TypographyComponent = wrappedWithTheme(
			<Paragraph truncate={true} columnCount={3} columnWidth={100} contextualContent={true} limitWidth={300}>Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
		);
		render(<TypographyComponent />);
	});

	test('is rendered Label', () => {
		const TypographyComponent = wrappedWithTheme(
			<Label truncate={true} columnCount={3} columnWidth={100} contextualContent={true} limitWidth={300}>Label Example</Label>
		);
		render(<TypographyComponent />);
	});

	test('is rendered Caption', () => {
		const TypographyComponent = wrappedWithTheme(
			<Caption truncate={true} columnCount={3} columnWidth={100} contextualContent={true} limitWidth={300} >Caption Example</Caption>
		);
		render(<TypographyComponent />);
	});


	test('is rendered Paragraph with truncate false', () => {
		const TypographyComponent = wrappedWithTheme(
			<Paragraph truncate={false} columnCount={3} columnWidth={100} contextualContent={true} limitWidth={300}>Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
		);
		render(<TypographyComponent />);
	});

	test('is rendered Label with truncate false', () => {
		const TypographyComponent = wrappedWithTheme(
			<Label truncate={false} columnCount={3} columnWidth={100} contextualContent={true} limitWidth={300} $as="a">Label Example</Label>
		);
		render(<TypographyComponent />);
	});

	test('is rendered Caption with truncate false', () => {
		const TypographyComponent = wrappedWithTheme(
			<Caption truncate={false} columnCount={3} columnWidth={100} contextualContent={true} limitWidth={300} >Caption Example</Caption>
		);
		render(<TypographyComponent />);
	});

	test('is rendered Caption with truncate false', () => {
		const TypographyComponent = wrappedWithTheme(
			<Caption truncate={false} columnCount={3} columnWidth={100} contextualContent={true} limitWidth={300} >Caption Example</Caption>
		);
		render(<TypographyComponent />);


	});

	test('is rendered Paragraph - right click for context content', () => {
		const TypographyComponent = wrappedWithTheme(
			<Paragraph truncate={false} columnCount={3} columnWidth={100} contextualContent={true} limitWidth={300}>Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
		);

		const { container } = render(<TypographyComponent />);

		const parComponent = container.querySelector('p[tabindex="0"]');
		expect(parComponent).toBeInTheDocument();

		if (parComponent) {
			fireEvent.contextMenu(parComponent)
		}

	});

});