import React from 'react';
import useOnClickOutside from '../../../Utilities/hooks/useOnClickOutside';
import { CloseButtonComponent } from '../../../Utilities/utils/CloseButtonComponent';
import { ShortcutsListView } from './components/ShortcutsListView';
import { TShortcutListDrawer } from './types';

function ShortcutsListDrawer({
	id = 'shortcuts-list',
	title,
	defaultGroupTitle,
	isOpen,
	onCloseShorcuts,
	viewMode,
	showBackdrop = false,
	zIndex = 1,
	offset = '0',
	enableSearch = false,
	enableShortcutsActions = false,
}: TShortcutListDrawer) {
	const onClickOutsideInternalHandler = () => {
		onCloseShorcuts();
	};
	const { ref: refOnClickOutside } = useOnClickOutside(onClickOutsideInternalHandler);

	return (
		<div
			style={{
				zIndex: zIndex || 'var(--epods--zindex-drawer)',
				backgroundColor: 'rgba(0,0,0,0.5)',
				display: isOpen ? 'block' : 'hidden',
				position: 'absolute',
				top: '0',
				right: '0',
				width: showBackdrop ? '100vw' : '500px',
				height: '100%',
			}}
		>
			<div
				style={{
					position: 'absolute',
					top: '0',
					right: '0',
					width: '500px',
					height: '100%',
					boxShadow: '-8px 0px 16px rgba(69, 90, 100, 0.15)',
					background: 'var(--epods--color-bg)',
					padding: 'var(--epods--space-inset-m)',
					paddingTop: offset || 'var(--epods--space-inset-xl)',
				}}
				ref={refOnClickOutside}
			>
				<div style={{ display: 'flex', flexDirection: 'row', height: '100%' }}>
					<div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
						<ShortcutsListView
							title={title}
							id={id}
							defaultGroupTitle={defaultGroupTitle}
							viewMode={viewMode}
							enableSearch={enableSearch}
							enableShortcutsActions={enableShortcutsActions}
						/>
					</div>
					<div
						style={{ paddingTop: 'var(--epods--space-inset-m)', marginLeft: 'var(--epods--space-inset-m)' }}
					>
						<CloseButtonComponent onClick={() => onCloseShorcuts()} />
					</div>
				</div>
			</div>
			{/* </Drawer > */}
		</div>
	);
}

export default ShortcutsListDrawer;
