import i18next from 'i18next';
import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import en from './i18n/en';
import tr from './i18n/tr';
import ar from './i18n/ar';
import authRoles from '@auth/authRoles';

i18next.addResourceBundle('en', 'examplePage', en);
i18next.addResourceBundle('tr', 'examplePage', tr);
i18next.addResourceBundle('ar', 'examplePage', ar);

const Example = lazy(() => import('./Example'));

/**
 * The Example page route.
 * Only accessible by superadmin users.
 */
const ExampleRoute: FuseRouteItemType = {
	path: 'example',
	element: <Example />,
     auth: authRoles.onlyGuest // Restrict access to superadmin only ,can be onlyGuest
};

export default ExampleRoute;
