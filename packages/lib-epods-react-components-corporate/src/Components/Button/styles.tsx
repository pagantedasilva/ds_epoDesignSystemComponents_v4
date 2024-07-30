export const buttonStyles = (props) => {
    const { size = 'default' } = props;

    return {
        onlyIconsWidth: props.onlyIcon
            ? { width: 'var(--epods--button-onlyicon-' + size + '-width)' }
            : {},

        roundedIconButton: (props.shape == 'pill')
            ? { borderRadius: 'var(--epods--button-onlyicon-' + size + '-width)' }
            : {}
    }
}