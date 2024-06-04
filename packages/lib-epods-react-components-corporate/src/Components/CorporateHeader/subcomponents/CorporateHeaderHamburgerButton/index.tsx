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
		<button
			aria-label={ariaLabel}
			className={`hamburger hamburger--slider ${opened ? 'is-active' : ''} ${css({
				border: 0,
				padding: 0,
				background: 'none',
			})}`}
			type="button"
			onClick={onToggle}
		>
			{opened ? (
				<Button theme="minimal" onlyIcon iconBefore="close" />
			) : (
				<Button theme="minimal" onlyIcon iconBefore="menu" />
			)}
		</button>
	);
};

export default CorporateHeaderHamburgerButton;
