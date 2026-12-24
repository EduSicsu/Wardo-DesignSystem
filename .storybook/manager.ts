import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Wardo Design System',
    brandUrl: 'https://github.com/EduSicsu/Wardo-DesignSystem',
    brandTarget: '_blank',
  }),
});
