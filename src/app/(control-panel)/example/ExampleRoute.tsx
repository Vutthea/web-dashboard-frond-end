// import i18next from 'i18next';
// import { lazy } from 'react';
// import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
// import en from './i18n/en';
// import tr from './i18n/tr';
// import ar from './i18n/ar';
// import authRoles from '@auth/authRoles';
// // import ViewPermission from '../permission-list/page-permissin/ViewPermission';
// //import Permission from '../permission-list/page-permissin/Permission';

// i18next.addResourceBundle('en', 'examplePage', en);
// i18next.addResourceBundle('tr', 'examplePage', tr);
// i18next.addResourceBundle('ar', 'examplePage', ar);

// const Example = lazy(() => import('./Example'));

// const CreatePermission = lazy(() => import('../permission-list/CraetePermission'));
// const Permission = lazy(() => import('../permission-list/Permission'));
// /**
//  * The Example page route.
//  * Only accessible by superadmin users.
//  */
// const ExampleRoute: FuseRouteItemType = {
// 	path: 'example',
// 	element: <Example />,
// 	auth: authRoles.onlyGuest // Restrict access to superadmin only ,can be onlyGuest
// };
// // Route Craete Permissin
// const CreatePerRoute: FuseRouteItemType = {
// 	path: 'CreatePermission',
// 	element: <CreatePermission />,
// 	auth: authRoles.onlyGuest // Restrict access to superadmin only ,can be onlyGuest
// };
// // Route Page Permission
// const PermissionRoute: FuseRouteItemType = {
// 	path: 'permission',
// 	element: <Permission />,
// 	auth: authRoles.onlyGuest // Restrict access to superadmin only ,can be onlyGuest
// };
// //Route ViewPermissin

// const routes: FuseRouteItemType[] = [ExampleRoute, CreatePerRoute, PermissionRoute];
// export default routes;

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
