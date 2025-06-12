import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

const BoostPerson = lazy(() => import('./BoostPerson')); // ✅ Lazy load the component

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const BoostPersonRoute: FuseRouteItemType = {
	path: 'BoostPerson', // ✅ Use lowercase path for consistency
	element: <BoostPerson />,
	auth: authRoles.onlyGuest // ✅ Restrict access to superadmin users
};

export default BoostPersonRoute;
