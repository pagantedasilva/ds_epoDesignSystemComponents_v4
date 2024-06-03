import React from 'react';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';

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
			{opened ? <MIcon icon="close" /> : <MIcon icon="menu" />}
		</button>
	);
};

export default CorporateHeaderHamburgerButton;
