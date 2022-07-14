import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { C5, C6, Caption, H1, H2, H3, H4, H5, H6, Label, Paragraph } from '../';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { withTooltip } from '../../../Utilities/hoc';
import { TButton } from '../../Button';
import { Tooltip } from '../../Tooltip';
import { LayerTooltip } from '../../Layer';
import { ContextMenu, ContextMenuItem } from '../../Contextmenu-next';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { BasicItem } from '../../List';


describe('Typography Default Sample component', () => {
	const TypographyComponent = wrappedWithTheme(
		<div className="m-l p-l">
			<Label>Source sans pro</Label>
			<Paragraph>Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>

			<hr />
			<H1>Header 1</H1>
			<H2>Header 2</H2>
			<H3>Header 3</H3>
			<H4>Header 4</H4>
			<H5>Header 5</H5>
			<H6>Header 6</H6>
			<C5>C5</C5>
			<C6>C6</C6>
		</div>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<TypographyComponent />);
	});
});
