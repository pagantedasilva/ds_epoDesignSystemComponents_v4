import React from 'react';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { Button } from '../../../Button';

interface CorporateHeaderHamburgerButtonProps {
	ariaLabel: string;
	opened: boolean;
	onToggle: () => void;
}

const CorporateHeaderHamburgerButton: React.FC<CorporateHeaderHamburgerButtonProps> = ({
	opened,
	onToggle,
	ariaLabel,
}) => {
	const [css] = useStyletron();

	return (
		<div
			className={`${opened ? 'is-active' : ''} ${css({
				border: 0,
				padding: 0,
				background: 'none',
				zIndex: 1,
			})}`}
		>
			{opened ? (
				<Button theme="minimal" aria-label={ariaLabel} onlyIcon iconBefore="close" onClick={onToggle} />
			) : (
				<Button theme="minimal" aria-label={ariaLabel} onlyIcon iconBefore="menu" onClick={onToggle} />
			)}
		</div>
	);
};

export default CorporateHeaderHamburgerButton;
