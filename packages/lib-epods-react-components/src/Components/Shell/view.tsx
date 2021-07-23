import React from 'react';
import 'flexlayout-react/style/light.css';
import { FlexLayoutProvider, FlexLayoutRenderer } from '../../Lib/FlexLayout';
import { Container, FlexLayoutContainer, FlexLayoutWrapper } from './styles';

type IDummyProps = {
	header?: (props: {
		isKeyboardShortcutsDrawerOpened: boolean;
		toggleKeyboardShortcutDrawer: Function;
	}) => JSX.Element;
	sidebar?: JSX.Element;
	other?: JSX.Element;
	componentMap: Record<string, unknown>;
};

export const EpoShell: React.FC<IDummyProps> = ({ header, other, sidebar, children, componentMap }) => {
	const [isKeyboardShortcutsDrawerOpened, setIsKeyboardShortcutsDrawerOpened] = React.useState(false);
	const toggleKeyboardShortcutDrawer = () => setIsKeyboardShortcutsDrawerOpened(cur => !cur);

	if (!children) {
		throw new Error('Shell component requires children to be passed.');
	}

	return (
		<Container>
			<FlexLayoutContainer>
				<FlexLayoutWrapper>
					<FlexLayoutProvider componentMap={componentMap}>
						{header ? header({ isKeyboardShortcutsDrawerOpened, toggleKeyboardShortcutDrawer }) : null}
						<div className="d-flex flex-grow-1 overflow-hidden">
							{sidebar
								? React.cloneElement(sidebar, {
										className: `${sidebar.props.className || ''} flex-shrink-0 border-right`,
								  })
								: null}
							<main className="flex-grow-1 scrollable-y">
								<FlexLayoutRenderer>{children}</FlexLayoutRenderer>
							</main>
							{other ? other : null}
						</div>
					</FlexLayoutProvider>
				</FlexLayoutWrapper>
			</FlexLayoutContainer>
		</Container>
	);
};
