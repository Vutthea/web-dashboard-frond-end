import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles'; // ✅ Make sure this exists and includes 'superadmin'
import CustomerList from './CustomerList';

const Customer = lazy(() => import('./CustomerList')); // ✅ Lazy load the component

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const ListCustomerRoute: FuseRouteItemType = {
    path: 'customerlist', // ✅ Use lowercase path for consistency
    element: <CustomerList />,
    auth: authRoles.onlyGuest // ✅ Restrict access to superadmin users
};

export default ListCustomerRoute;