import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

// const CreatePage = lazy(() => import('../CreatePage'));
const Permission = lazy(() => import('./Permission'));

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const PermissionRoute: FuseRouteItemType = {
	path: 'permission', //
	element: <Permission />,
	auth: authRoles.onlyGuest
};

export default PermissionRoute;
