import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'

const PaymentView = lazy(() => import('./PaymentView')); 

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const PaymentViewRoute: FuseRouteItemType = {
    path: 'PaymentView', // 
    element: <PaymentView />,
    auth: authRoles.onlyGuest 
};

export default PaymentViewRoute;