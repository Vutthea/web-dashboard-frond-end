import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

// const CreatePage = lazy(() => import('../CreatePage'));
const CreatePage = lazy(() => import('./CreatePage'));

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const CreatePageRoute: FuseRouteItemType = {
	path: 'CreatePage', //
	element: <CreatePage />,
	auth: authRoles.onlyGuest
};

export default CreatePageRoute;
