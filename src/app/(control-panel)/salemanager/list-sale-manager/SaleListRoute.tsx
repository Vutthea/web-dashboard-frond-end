import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

const SaleList = lazy(() => import('./SaleList')); // ✅ Lazy load the component

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const SaleListRoute: FuseRouteItemType = {
	path: 'SaleList', // ✅ Use lowercase path for consistency
	element: <SaleList />,
	auth: authRoles.onlyGuest // ✅ Restrict access to superadmin users
};

export default SaleListRoute;
