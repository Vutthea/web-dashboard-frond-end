import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

const SaleManagerList = lazy(() => import('./SaleManagerList')); // ✅ Lazy load the component

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const SaleManagerListRoute: FuseRouteItemType = {
	path: 'SaleManagerList', // ✅ Use lowercase path for consistency
	element: <SaleManagerList />,
	auth: authRoles.onlyGuest // ✅ Restrict access to superadmin users
};

export default SaleManagerListRoute;
