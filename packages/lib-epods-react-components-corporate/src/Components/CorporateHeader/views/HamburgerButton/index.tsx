import React from 'react';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { Button } from '../../../Button';
import { rootStyles } from './styles';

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
		<div className={`${opened ? 'is-active' : ''} ${css({ ...rootStyles })}`}>
			{opened ? (
				<Button theme="minimal" aria-label={ariaLabel} onlyIcon iconBefore="close" onClick={onToggle} />
			) : (
				<Button theme="minimal" aria-label={ariaLabel} onlyIcon iconBefore="menu" onClick={onToggle} />
			)}
		</div>
	);
};

export default CorporateHeaderHamburgerButton;
