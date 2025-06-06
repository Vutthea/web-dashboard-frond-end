import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; 

const Payment = lazy(() => import('./Payment'));

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const PaymentRoute: FuseRouteItemType = {
    path: 'Payment', // ✅
    element: <Payment />,
    auth: authRoles.onlyGuest // 
};

export default PaymentRoute;
