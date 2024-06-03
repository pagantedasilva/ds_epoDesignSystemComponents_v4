import React from 'react';
import './styles.scss';

interface CorporateHeaderHamburgerButtonProps {
	opened: boolean;
	onToggle: () => void;
}

const CorporateHeaderHamburgerButton: React.FC<CorporateHeaderHamburgerButtonProps> = ({ opened, onToggle }) => {
	return (
		<button className={`hamburger hamburger--slider ${opened ? 'is-active' : ''}`} type="button" onClick={onToggle}>
			<span className="hamburger-box">
				<span className="hamburger-inner"></span>
			</span>
		</button>
	);
};

export default CorporateHeaderHamburgerButton;
