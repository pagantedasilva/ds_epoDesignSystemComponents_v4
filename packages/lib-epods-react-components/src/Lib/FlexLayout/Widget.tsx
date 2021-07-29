import React from 'react';
import { WidgetContainer, WidgetHeader, WidgetBody, WidgetFooter } from './styles';

export function Widget() {
	return (
		<WidgetContainer>
			<WidgetHeader>Widget header 2 placeholder (swap me)</WidgetHeader>
			<WidgetBody>Widget body placeholder (swap me)</WidgetBody>
			<WidgetFooter>Widget footer placeholder (swap me)</WidgetFooter>
		</WidgetContainer>
	);
}
