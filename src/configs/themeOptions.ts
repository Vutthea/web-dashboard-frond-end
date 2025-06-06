import themesConfig from 'src/configs/themesConfig';

// Simplified theme options - only default theme
const themeOptions = [
	{
		id: 'Default',
		section: {
			main: themesConfig.default,
			navbar: themesConfig.defaultDark,
			toolbar: themesConfig.default,
			footer: themesConfig.defaultDark
		}
	}
];

export default themeOptions;
