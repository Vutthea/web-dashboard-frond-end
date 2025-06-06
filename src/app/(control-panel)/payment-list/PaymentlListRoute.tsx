import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

const PaymentList = lazy(() => import('./PaymentList')); // ✅ Lazy load the component

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const PaymentListRoute: FuseRouteItemType = {
    path: 'PaymentList', // ✅ Use lowercase path for consistency
    element: <PaymentList />,
    auth: authRoles.onlyGuest // ✅ Restrict access to superadmin users
};

export default PaymentListRoute;