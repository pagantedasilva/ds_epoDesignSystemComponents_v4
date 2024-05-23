import React, { useState, useRef, useEffect } from 'react';
import { useStyletron } from '../../../Themes';
import { StatefulPopover } from '../../Popover';
import { PLACEMENT, TRIGGER_TYPE } from 'baseui/popover';

export const NestedMenusNew = React.memo((props: any) => {
	const [css] = useStyletron();
	const { items } = props;

	return (
		<ul
			className={css({
				paddingLeft: '8px',
				maxHeight: '70vh',
				overflowX: 'hidden',
				overflowY: 'scroll',
			})}
		>
			{items.map((item, index) => {
				return (
					<li className={css({ backgroundColor: undefined })}>
						{item.subList ? (
							<StatefulPopover
								focusLock
								// renderAll
								autoFocus
								inverted
								placement={PLACEMENT.rightTop}
								triggerType={TRIGGER_TYPE.hover}
								content={<NestedMenusNew items={item.subList} />}
								ignoreBoundary
								// preventOverflow={true}
							>
								<div>
									{item.label} {'->'}
								</div>
							</StatefulPopover>
						) : (
							<div>{item.label}</div>
						)}
					</li>
				);
			})}
		</ul>
	);
});

export const Controlled = () => {
	const [open, setOpen] = useState(false);
	return (
		<div className="App">
			<h1>Floating UI — Popover</h1>
			<h2>item</h2>
			<h2>item</h2>
			<h2>item</h2>
			{/* <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger onClick={() => setOpen((v) => !v)}>
            My trigger
          </PopoverTrigger>
          <PopoverContent className="Popover">
            <Controlled />
          </PopoverContent>
        </Popover> */}
			<h2>item</h2>
			<h2>item</h2>
		</div>
	);
};
