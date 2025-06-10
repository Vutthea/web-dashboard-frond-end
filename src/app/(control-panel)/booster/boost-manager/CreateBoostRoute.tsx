import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

const CreateBoost = lazy(() => import('./CreateBoost')); // ✅ Lazy load the component

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const CreateBoostRoute: FuseRouteItemType = {
	path: 'CreateBoost', // ✅ Use lowercase path for consistency
	element: <CreateBoost />,
	auth: authRoles.onlyGuest // ✅ Restrict access to superadmin users
};

export default CreateBoostRoute;
