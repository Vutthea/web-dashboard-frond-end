import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; 

const BoostList = lazy(() => import('./BoostList')); 

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const BoostListRoute: FuseRouteItemType = {
	path: 'BoostList', 
	element: <BoostList />,
	auth: authRoles.onlyGuest // ✅ Restrict access to superadmin users
};

export default BoostListRoute;
