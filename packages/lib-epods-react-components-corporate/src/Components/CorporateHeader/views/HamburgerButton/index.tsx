import React from 'react';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { Button } from '../../../Button';
import { rootStyles } from './styles';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';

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
				<Button size="large" theme="minimal" aria-label={ariaLabel} onClick={onToggle}>
					<MIcon icon="close" size="35px"></MIcon>
				</Button>
			) : (
				<Button size="large" theme="minimal" aria-label={ariaLabel} onClick={onToggle}>
					<MIcon icon="menu" size="35px"></MIcon>
				</Button>
			)}
		</div>
	);
};

export default CorporateHeaderHamburgerButton;
