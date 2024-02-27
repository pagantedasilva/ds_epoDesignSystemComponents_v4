import React, { useRef, useEffect, useState } from 'react';
import { useStyletron } from '../../../../Themes';
import { Button } from '../../../../Components';

import { MoreVert } from '../../../../Icons/MoreVert';
import { OpenPanel } from '../../../../Icons/OpenPanel';
import { TButton } from '../../../Button';
import { Add } from '../../../../Icons/Add';

const DrawerItem = props => {
	const { title, currentBreakpoint, id, hidden } = props;
	const [css] = useStyletron();
	return (
		<article
			id={id}
			className={`${props.className || ''} ${css({
				backgroundColor: hidden ? 'red' : 'white',
				border: '2px solid rgb(176, 190, 197)',
				borderRadius: '6px',
				padding: '8px',
				gap: '4px',
				display: 'flex',
				// flexDirection: 'row',
				maxHeight: '44px',
				// alignItems: 'start',
				visibility: hidden ? 'hidden' : undefined,
			})}`}
		>
			<div
				className={`${props.className || ''} ${css({
					backgroundColor: 'lightgray',
					border: '2px solid rgb(176, 190, 197)',
					borderRadius: '3px',
					height: '24px',
					width: '24px',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
				})}`}
			>
				1
			</div>

			<div
				className={`${props.className || ''} ${css({
					textOverflow: 'ellipsis',
					whiteSpace: 'nowrap',
					overflow: 'hidden',
					wordBreak: 'keep-all',
					maxWidth: currentBreakpoint === 0 ? undefined : '52px',
					height: '24px',
				})}`}
			>
				{title}
			</div>

			{currentBreakpoint < 2 && (
				<div
					className={`${props.className || ''} ${css({
						wordBreak: 'keep-all',
						height: '24px',
						display: 'flex',
						color: 'grey',
					})}`}
				>
					{`(nnn)`}
				</div>
			)}

			{currentBreakpoint < 4 && (
				<div
					className={`${props.className || ''} ${css({
						height: '24px',
						width: '24px',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
					})}`}
				>
					<Add size="small" />
				</div>
			)}
			{currentBreakpoint < 3 && (
				<div
					className={`${props.className || ''} ${css({
						height: '24px',
						width: '24px',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
					})}`}
				>
					<OpenPanel size="small" />
				</div>
			)}
			<div
				className={`${props.className || ''} ${css({
					height: '24px',
					width: '24px',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
				})}`}
			>
				<MoreVert size="small" />
			</div>
		</article>
	);
};

export default DrawerItem;
