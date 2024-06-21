import React from 'react';
import { Input } from '../../../Components/Input';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { useHighlighterFilter } from '../';
import items from './testData.json';

export default {
	title: 'Utils/useHighlighterFilter (experimental)/Highlighter Example',
	component: Input,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
	},
};

export const HighlighterExample = () => {
	const { handleOnSearch, itemResults, Highlighter, setQuery, query } = useHighlighterFilter(items, ['brand']);
	const [css] = useStyletron();

	return (
		<div className={css({ width: '300px' })}>
			<Input
				name="name"
				id="id-input"
				value={query}
				placeholder="Search"
				aria-label="Real label"
				onChange={handleOnSearch}
				clearable
				onClearClick={() => setQuery('')}
				autoComplete={'off'}
			/>
			<ul>
				{itemResults.map((item, index) => {
					return (
						<li key={index}>
							<Highlighter
								highlightClassName={css({
									color: `var(--epods--color-text-primary)`,
									fontFamily: `var(--epods--font-base-bold)`,
									background: 'transparent',
								})}
								className={'d-block text-ellipsis-1'}
								searchWords={[query]}
								autoEscape
								textToHighlight={item.brand}
							/>
						</li>
					);
				})}
			</ul>
		</div>
	);
};
