import { useEffect } from 'react';
import useJwtAuth from '@auth/services/jwt/useJwtAuth';
import FuseLoading from '@fuse/core/FuseLoading';

/**
 * The sign out page component.
 */
function SignOutPage() {
	const { signOut } = useJwtAuth();

	useEffect(() => {
		signOut();
	}, [signOut]);

	return <FuseLoading />;
}

export default SignOutPage;
