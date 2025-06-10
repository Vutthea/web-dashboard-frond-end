import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import authRoles from '@auth/authRoles';

const ListInfoBoost = lazy(() => import('./ListInfoBoost'));

/**
 * The Customer page route.
 * Only accessible by superadmin users.
 */
const ListInfoBoostRoute: FuseRouteItemType = {
	path: 'ListInfoBoost',
	element: <ListInfoBoost />,
	auth: authRoles.onlyGuest
};

export default ListInfoBoostRoute;
