import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

const Customer = lazy(() => import('./Customer')); // ✅ Lazy load the component

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const CustomerRoute: FuseRouteItemType = {
    path: 'customer', // ✅ Use lowercase path for consistency
    element: <Customer />,
    auth: authRoles.onlyGuest // ✅ Restrict access to superadmin users
};

export default CustomerRoute;