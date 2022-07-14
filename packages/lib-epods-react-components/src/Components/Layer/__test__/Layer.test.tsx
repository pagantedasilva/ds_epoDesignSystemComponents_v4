import React from 'react';
import { render, screen, cleanup, getByLabelText, fireEvent, waitForElementToBeRemoved, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { LayerTooltip, } from '..';
import { Button } from '../../Button';
import { Paragraph } from '../../Typography';

// LayerTooltip tests:
//
//	tooltip with undefined props and no childen components

describe('LayerTooltip component with undefined props and no childen components', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('no tooltip component is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class]')).toBeInTheDocument();
		expect(container.querySelector('div[class] > *')).toBeNull();
	});
});

//	tooltip with undefined props and child components (button, p, img)

describe('LayerTooltip component with undefined props and child components (Button)', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip>
			<Button ellipsis onClick={() => alert("Button event")}>
				Hover me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is not rendered on click', async () => {
		const { container } = render(<DPComponentDefault />);

		const button = container.querySelector('button')
		if (button) {
			fireEvent.click(button)
		}

		await new Promise((r) => setTimeout(r, 400));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});

	test('tooltip is not rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 400));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component with undefined props and child components (P)', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip>
			<p>
				Hover me
			</p>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('p is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > p')).toBeInTheDocument();
	});

	test('tooltip is not rendered on click', async () => {
		const { container } = render(<DPComponentDefault />);

		const button = container.querySelector('div[class] > p')
		if (button) {
			fireEvent.click(button)
		}

		await new Promise((r) => setTimeout(r, 400));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});

	test('tooltip is not rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > p')).toBeInTheDocument();

		const button = container.querySelector('div[class] > p')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 400));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component with undefined props and child components (IMG)', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip>
			<img src="https://picsum.photos/130" />
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('img is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > img')).toBeInTheDocument();
	});

	test('tooltip is not rendered on click', async () => {
		const { container } = render(<DPComponentDefault />);

		const button = container.querySelector('div[class] > img')
		if (button) {
			fireEvent.click(button)
		}

		await new Promise((r) => setTimeout(r, 400));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});

	test('tooltip is not rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > img')).toBeInTheDocument();

		const button = container.querySelector('div[class] > img')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 400));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});
});


//  tooltip with defined props (every relevant combination) and child components (p, button, img)

describe('LayerTooltip component with defined props and child components (Button)', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="bottom" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Hover me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is not rendered on click', async () => {
		const { container } = render(<DPComponentDefault />);

		const button = container.querySelector('button')
		if (button) {
			fireEvent.click(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});


	test('tooltip onFocus and onBlur', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.focus(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });

		if (button) {
			fireEvent.blur(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component with defined props and child components (P)', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="bottom" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<p className="hoverParagraph">
				Hover me
			</p>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('p is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.hoverParagraph')).toBeInTheDocument();
	});

	test('p is not rendered on click', async () => {
		const { container } = render(<DPComponentDefault />);

		const button = container.querySelector('.hoverParagraph')
		if (button) {
			fireEvent.click(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});

	test('p is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > .hoverParagraph')).toBeInTheDocument();

		const button = container.querySelector('.hoverParagraph')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: ".text-inverted" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > .hoverParagraph')).toBeInTheDocument();

		const button = container.querySelector('.hoverParagraph')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('.text-inverted')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component with defined props and child components (IMG)', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="bottom" mouseTooltipDelay={500} mouseTooltipLifetime={5000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<img src="https://picsum.photos/130" />
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('img is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('img')).toBeInTheDocument();
	});

	test('tooltip is not rendered on click', async () => {
		const { container } = render(<DPComponentDefault />);

		const button = container.querySelector('img')
		if (button) {
			fireEvent.click(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > img')).toBeInTheDocument();

		const button = container.querySelector('img')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > img')).toBeInTheDocument();

		const button = container.querySelector('img')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});




//  LayerTooltip component (size variations)

describe('LayerTooltip component (size variations) - large', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="large" placement="bottom" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (size variations) - compact', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="compact" placement="bottom" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (size variations) - mini', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="mini" placement="bottom" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

//  LayerTooltip component (placement variations)

describe('LayerTooltip component (placement variations) - left', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="left" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - right', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="right" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - top', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="top" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - auto', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="auto" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - bottomRight', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="bottomRight" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - rightBottom', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="rightBottom" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - topLeft', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="topLeft" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - topRight', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="topRight" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - rightTop', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="rightTop" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - bottomLeft', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="bottomLeft" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - leftBottom', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="leftBottom" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

describe('LayerTooltip component (placement variations) - leftTop', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="leftTop" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="hover" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });
	});

	test('tooltip is not rendered on mouse out', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});

//  LayerTooltip component (mouseTooltipDelay variations)

//  LayerTooltip component (mouseTooltipLifetime variations)

//  LayerTooltip component (triggerType variations)

describe('LayerTooltip component (triggerType variations) - Click', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip size="default" placement="bottom" mouseTooltipDelay={500} mouseTooltipLifetime={1000} triggerType="click" content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Click me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('button is rendered', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('button')).toBeInTheDocument();
	});

	test('tooltip is rendered on click', async () => {
		const { container } = render(<DPComponentDefault />);

		const button = container.querySelector('button')
		if (button) {
			fireEvent.click(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).toBeInTheDocument();
		screen.getByText("Tether component provides a behavior where its content positioned relatively to a provided anchor element.", { selector: "p" });

	});

	test('tooltip is not rendered on hover', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.mouseOver(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
	});

	test('tooltip is not rendered on mouse out after click', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('div[class] > button')).toBeInTheDocument();

		const button = container.querySelector('button')
		if (button) {
			fireEvent.click(button)
		}

		await new Promise((r) => setTimeout(r, 500));

		if (button) {
			fireEvent.mouseOut(button)
		}

		await new Promise((r) => setTimeout(r, 1000));

		expect(container.querySelector('div[data-epo="epo-layertooltip-inner"]')).not.toBeInTheDocument();
		expect(container.querySelector('p')).not.toBeInTheDocument();
	});
});










describe('Default LayerTooltip component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Hover me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});


});

describe('Default LayerTooltip component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip content={
			<Paragraph className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Hover me
			</Button>
		</LayerTooltip>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});


});


describe('LayerTooltip component with content', () => {
	const DPComponentDefault = wrappedWithTheme(
		<LayerTooltip content={
			<Paragraph size="default" className="m-0 text-inverted">
				Tether component provides a behavior where its content positioned relatively to a provided anchor element.
			</Paragraph>} >
			<Button ellipsis onClick={() => alert("Button event")}>
				Hover me
			</Button>
		</LayerTooltip>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});


});

describe('LayerTooltip component with content by click', () => {
	const DPComponentDefault = wrappedWithTheme(
		<div style={{ margin: '125px auto 125px 500px' }}>
			<LayerTooltip size="default" placement="left" mouseTooltipDelay={5000} mouseTooltipLifetime={5000} triggerType="click" content={
				<Paragraph size="default" className="m-0 text-inverted">
					Tether component provides a behavior where its content positioned relatively to a provided anchor element.
				</Paragraph>} >
				<Button ellipsis onClick={() => alert("Button event")}>
					Hover me
				</Button>
			</LayerTooltip>
		</div>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});


});

describe('LayerTooltip component with content by click', () => {
	const DPComponentDefault = wrappedWithTheme(
		<div style={{ margin: '125px auto 125px 500px' }}>
			<LayerTooltip size="large" placement="right" mouseTooltipDelay={0} mouseTooltipLifetime={0} triggerType="hover" content={
				<Paragraph size="default" className="m-0 text-inverted">
					Tether component provides a behavior where its content positioned relatively to a provided anchor element.
				</Paragraph>} >
				<Button ellipsis onClick={() => alert("Button event")}>
					Hover me
				</Button>
			</LayerTooltip>
		</div>
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});


});


