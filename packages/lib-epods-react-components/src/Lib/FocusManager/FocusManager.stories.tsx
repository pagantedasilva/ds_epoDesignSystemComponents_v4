import React from 'react';
import { ArrowDirection, FocusManager } from '.';
import { ButtonGroup } from '../../Components/Button-group';
import { Button } from '../../Components/Button';
import { Accordion } from '../../Components/Accordion';
import { StatefulPanel } from '../../Components/Panel';

export default {
	title: 'Experimental/FocusManager',
	component: FocusManager,
	argTypes: {},
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export function OneButtonGroup() {
	return (
		<FocusManager>
			<ButtonGroup>
				<Button>First</Button>
				<Button>Second</Button>
				<Button>Last</Button>
			</ButtonGroup>
		</FocusManager>
	);
}

export function SeveralButtonGroups() {
	return (
		<div>
			<div>
				<h2>Left Right</h2>
				<FocusManager>
					<div className="d-flex">
						<ButtonGroup className="mr-l">
							<Button>First</Button>
							<Button>Second</Button>
							<Button>Last</Button>
						</ButtonGroup>

						<ButtonGroup className="mr-l">
							<Button>First</Button>
							<Button>Second</Button>
							<Button>Last</Button>
						</ButtonGroup>
						<div>
							<ButtonGroup>
								<Button>First</Button>
								<Button>Second</Button>
								<Button>Last</Button>
							</ButtonGroup>
						</div>
					</div>
				</FocusManager>
			</div>

			<div className="mt-l">
				<h2>Up Down</h2>
				<FocusManager direction={ArrowDirection.UpDown}>
					<div>
						<ButtonGroup className="mb-l">
							<Button>First</Button>
							<Button>Second</Button>
							<Button>Last</Button>
						</ButtonGroup>

						<ButtonGroup className="mb-l">
							<Button>First</Button>
							<Button>Second</Button>
							<Button>Last</Button>
						</ButtonGroup>
						<div>
							<ButtonGroup>
								<Button>First</Button>
								<Button>Second</Button>
								<Button>Last</Button>
							</ButtonGroup>
						</div>
					</div>
				</FocusManager>
			</div>
		</div>
	);
}

export function ComplexAccordion() {
	return (
		<Accordion accordion={false}>
			<FocusManager>
				<StatefulPanel accordionList title="Panel 1">
					<h2>Content 1</h2>
					<Button>Button 1</Button>
				</StatefulPanel>
				<StatefulPanel accordionList title="Panel 2">
					<h2>Content 2</h2>
					<Button>Button 2</Button>
				</StatefulPanel>
				<StatefulPanel accordionList title="Panel 3">
					<h2>Content 3</h2>
					<Button>Button 3</Button>
				</StatefulPanel>
			</FocusManager>
		</Accordion>
	);
}

export function ListOfFocusableCards() {
	return (
		<div>
			<div>
				<h1>Cards</h1>
				<FocusManager direction={ArrowDirection.UpDown}>
					<ul>
						<li>
							<div tabIndex={0}>
								<h2>Card 1</h2>
								<p>
									Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum odit repudiandae
									odio atque. Voluptatum aliquam tempora culpa atque, impedit dolor perferendis iusto
									at! Tempore quis doloribus eligendi magnam iste nulla.
								</p>
							</div>
						</li>
						<li>
							<div tabIndex={0}>
								<h2>Card 2</h2>
								<p>
									Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum odit repudiandae
									odio atque. Voluptatum aliquam tempora culpa atque, impedit dolor perferendis iusto
									at! Tempore quis doloribus eligendi magnam iste nulla.
								</p>
							</div>
						</li>
						<li>
							<div tabIndex={0}>
								<h2>Card 3</h2>
								<p>
									Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum odit repudiandae
									odio atque. Voluptatum aliquam tempora culpa atque, impedit dolor perferendis iusto
									at! Tempore quis doloribus eligendi magnam iste nulla.
								</p>
							</div>
						</li>
					</ul>
				</FocusManager>
			</div>
			<div className="mt-l">
				<h1>Cards With Buttons</h1>
				<FocusManager whitelistSelector="div" direction={ArrowDirection.UpDown}>
					<ul>
						<li>
							<div tabIndex={0}>
								<h2>Card 1</h2>
								<p>
									Lorem <a href="#asdasd">ipsum dolor sit amet </a>consectetur adipisicing elit.
									Nostrum odit repudiandae odio atque. Voluptatum aliquam tempora culpa atque, impedit
									dolor perferendis iusto at! Tempore quis doloribus eligendi magnam iste nulla.
								</p>
								<Button>Button 1</Button>
							</div>
						</li>
						<li>
							<div tabIndex={0}>
								<h2>Card 2</h2>
								<p>
									Lorem <a href="#asdasd">ipsum dolor sit amet </a>consectetur adipisicing elit.
									Nostrum odit repudiandae odio atque. Voluptatum aliquam tempora culpa atque, impedit
									dolor perferendis iusto at! Tempore quis doloribus eligendi magnam iste nulla.
								</p>
								<Button>Button 2</Button>
								<FocusManager direction={ArrowDirection.UpDown}>
									<ButtonGroup>
										<Button>First</Button>
										<Button>Second</Button>
										<Button>Last</Button>
									</ButtonGroup>
								</FocusManager>
							</div>
						</li>
						<li>
							<div tabIndex={0}>
								<h2>Card 3</h2>
								<p>
									Lorem <a href="#asdasd">ipsum dolor sit amet </a>consectetur adipisicing elit.
									Nostrum odit repudiandae odio atque. Voluptatum aliquam tempora culpa atque, impedit
									dolor perferendis iusto at! Tempore quis doloribus eligendi magnam iste nulla.
								</p>
								<Button>Button 3</Button>
							</div>
						</li>
					</ul>
				</FocusManager>
			</div>
		</div>
	);
}
