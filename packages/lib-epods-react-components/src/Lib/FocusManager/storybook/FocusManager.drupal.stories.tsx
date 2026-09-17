import React from 'react';
import { ArrowDirection, FocusManager } from '..';
import { ButtonGroup } from '../../../Components/Button-group';
import { Button } from '../../../Components/Button';
import { Accordion } from '../../../Components/Accordion';
import { StatefulPanel } from '../../../Components/Panel';
import { FormControlFieldset } from '../../../Components/Form-control';
import { Checkbox } from '../../../Components/Checkbox';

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

export function ListOfCheckboxes() {
	return (
		<>
			<h2>Native Checkbox</h2>
			<FocusManager enableLooping={false}>
				<div className="d-flex">
					<label>
						<input type="checkbox" />
						Checkbox 1
					</label>
					<label>
						<input type="checkbox" />
						Checkbox 2
					</label>
					<label>
						<input type="checkbox" />
						Checkbox 3
					</label>
				</div>
			</FocusManager>

			<FormControlFieldset label="Horizontal">
				<div className="d-flex">
					<FocusManager includeHidden>
						<Checkbox>Checkbox 1</Checkbox>
						<Checkbox>Checkbox 2</Checkbox>
						<Checkbox>Checkbox 3</Checkbox>
					</FocusManager>
				</div>
			</FormControlFieldset>

			<FormControlFieldset label="Horizontal (2nd technique)">
				<FocusManager includeHidden>
					<div>
						<Checkbox>Checkbox 1</Checkbox>
					</div>
					<div>
						<Checkbox>Checkbox 2</Checkbox>
					</div>
					<div>
						<Checkbox>Checkbox 3</Checkbox>
					</div>
				</FocusManager>
			</FormControlFieldset>

			<FormControlFieldset label="Vertical">
				<FocusManager direction={ArrowDirection.UpDown} includeHidden>
					<Checkbox>Checkbox 1</Checkbox>
					<Checkbox>Checkbox 2</Checkbox>
					<Checkbox>Checkbox 3</Checkbox>
				</FocusManager>
			</FormControlFieldset>
		</>
	);
}

export function SeveralButtonGroups() {
	return (
		<div>
			<div>
				<h2>Left Right</h2>
				<FocusManager>
					<div className="d-flex">
						<ButtonGroup className="mr-l" disableKeyboardSupport>
							<Button>First</Button>
							<Button>Second</Button>
							<Button>Last</Button>
						</ButtonGroup>

						<ButtonGroup className="mr-l" disableKeyboardSupport>
							<Button>First</Button>
							<Button>Second</Button>
							<Button>Last</Button>
						</ButtonGroup>
						<div>
							<ButtonGroup disableKeyboardSupport>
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
						<ButtonGroup className="mb-l" disableKeyboardSupport>
							<Button>First</Button>
							<Button>Second</Button>
							<Button>Last</Button>
						</ButtonGroup>

						<ButtonGroup className="mb-l" disableKeyboardSupport>
							<Button>First</Button>
							<Button>Second</Button>
							<Button>Last</Button>
						</ButtonGroup>
						<div>
							<ButtonGroup disableKeyboardSupport>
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

export const BypassToButtonGroupFirstElement = () => {
	return (
		<FocusManager whitelistSelector="*:first-of-type">
			<div className="d-flex">
				<ButtonGroup theme="tertiary" className="mr-s" disableKeyboardSupport>
					<Button iconBefore="edit">Fixed toolbar</Button>
					<Button iconBefore="edit" />
					<Button iconBefore="edit" />
					<Button iconBefore="edit" />
					<Button iconBefore="edit" />
				</ButtonGroup>
				<ButtonGroup theme="tertiary" className="mr-s" disableKeyboardSupport>
					<Button iconBefore="edit">Fixed toolbar</Button>
					<Button iconBefore="edit" />
					<Button iconBefore="edit" />
					<Button iconBefore="edit" />
					<Button iconBefore="edit" />
				</ButtonGroup>
				<Button iconBefore="more_horiz" theme="tertiary" />
			</div>
		</FocusManager>
	);
};

function CustomComponent(props) {
	return (
		<div className="d-flex" {...props}>
			<ButtonGroup theme="tertiary" className="mr-s" disableKeyboardSupport>
				<Button iconBefore="edit">Fixed toolbar</Button>
				<Button iconBefore="edit" />
				<Button iconBefore="edit" />
				<Button iconBefore="edit" />
				<Button iconBefore="edit" />
			</ButtonGroup>
			<ButtonGroup theme="tertiary" className="mr-s" disableKeyboardSupport>
				<Button iconBefore="edit">Fixed toolbar</Button>
				<Button iconBefore="edit" />
				<Button iconBefore="edit" />
				<Button iconBefore="edit" />
				<Button iconBefore="edit" />
			</ButtonGroup>
			<Button iconBefore="more_horiz" theme="tertiary" />
		</div>
	);
}
export const WithCustomComponent = () => {
	return (
		<>
			<h2>Without custom component</h2>
			<FocusManager whitelistSelector="*:first-of-type">
				<div className="d-flex">
					<ButtonGroup theme="tertiary" className="mr-s" disableKeyboardSupport>
						<Button iconBefore="edit">Fixed toolbar</Button>
						<Button iconBefore="edit" />
						<Button iconBefore="edit" />
						<Button iconBefore="edit" />
						<Button iconBefore="edit" />
					</ButtonGroup>
					<ButtonGroup theme="tertiary" className="mr-s" disableKeyboardSupport>
						<Button iconBefore="edit">Fixed toolbar</Button>
						<Button iconBefore="edit" />
						<Button iconBefore="edit" />
						<Button iconBefore="edit" />
						<Button iconBefore="edit" />
					</ButtonGroup>
					<Button iconBefore="more_horiz" theme="tertiary" />
				</div>
			</FocusManager>
			<div className="mt-xl" />
			<h2>With custom component</h2>
			<p>Note: the custom component needs to foward the props</p>

			<FocusManager whitelistSelector="*:first-of-type">
				<CustomComponent />
			</FocusManager>
		</>
	);
};
