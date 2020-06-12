export default { title: 'Slider' };
import { text, number } from '@storybook/addon-knobs';

// export const slider = () =>
//     `<h2>&nbsp;&nbsp;&nbsp;Slider</h2>
//     <hr />
//     <epo-slider value="60"></epo-slider>
//     <h2>Slider Range</h2>
//     <hr />
//     <epo-slider value=["60", "80"]></epo-slider>
//     <h2>Slider Overrides Usage</h2>
//     <epo-slider value=[200] min="10" max="500" step="10" slider-type="custom"></epo-slider>`;

export const Slider = () => {
	const slider = document.createElement('epo-slider');
	slider.value = [60];
	slider.min = number('min', 0);
	slider.max = number('max', 100);
	slider.step = 10;
	slider.onChange = prop => (slider.value = prop.value);
	return slider;
};

export const customSlider = () => {
	const slider = document.createElement('epo-slider');
	slider.value = [60];
	slider.min = number('min', 0);
	slider.max = number('max', 100);
	slider.step = 10;
	slider.onChange = prop => (slider.value = prop.value);
	slider.sliderType = text('sliderType', 'custom');
	return slider;
};
