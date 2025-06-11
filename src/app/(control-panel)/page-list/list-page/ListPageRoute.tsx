import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles';

const ListPage = lazy(() => import('./ListPage'));

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const ListPageRoute: FuseRouteItemType = {
	path: 'ListPage', // ✅
	element: <ListPage />,
	auth: authRoles.onlyGuest //
};

export default ListPageRoute;
