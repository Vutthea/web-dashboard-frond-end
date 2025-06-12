import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

// const CreatePage = lazy(() => import('../CreatePage'));
const CreatePermission = lazy(() => import('./CreatePermission'));

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const CreatePermissionRoute: FuseRouteItemType = {
	path: 'CreatePermission', //
	element: <CreatePermission />,
	auth: authRoles.onlyGuest
};

export default CreatePermissionRoute;
