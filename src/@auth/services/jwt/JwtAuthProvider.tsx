import { useState, useEffect, useCallback, useMemo, useImperativeHandle } from 'react';
import { FuseAuthProviderComponentProps, FuseAuthProviderState } from '@fuse/core/FuseAuthProvider/types/FuseAuthTypes';
import useLocalStorage from '@fuse/hooks/useLocalStorage';
import { authRefreshToken, authSignIn, authSignInWithToken, authUpdateDbUser } from '@auth/authApi';
import { User } from '../../user';
import { removeGlobalHeaders, setGlobalHeaders } from '@/utils/apiFetch';
import { isTokenValid } from './utils/jwtUtils';
import JwtAuthContext from '@auth/services/jwt/JwtAuthContext';
import { JwtAuthContextType } from '@auth/services/jwt/JwtAuthContext';
import { setNavigation } from '@/components/theme-layouts/components/navigation/store/navigationSlice';
import { useAppDispatch } from '@/store/hooks';

export type JwtSignInPayload = {
	username: string;
	password: string;
};

export type JwtSignUpPayload = {
	displayName: string;
	username: string;
	password: string;
};

function JwtAuthProvider(props: FuseAuthProviderComponentProps) {
	const { ref, children, onAuthStateChanged } = props;
	const dispatch = useAppDispatch();

	const {
		value: tokenStorageValue,
		setValue: setTokenStorageValue,
		removeValue: removeTokenStorageValue
	} = useLocalStorage<string>('jwt_access_token');

	/**
	 * Fuse Auth Provider State
	 */
	const [authState, setAuthState] = useState<FuseAuthProviderState<User>>({
		authStatus: 'configuring',
		isAuthenticated: false,
		user: null
	});

	/**
	 * Watch for changes in the auth state
	 * and pass them to the FuseAuthProvider
	 */
	useEffect(() => {
		if (onAuthStateChanged) {
			onAuthStateChanged(authState);
		}
	}, [authState, onAuthStateChanged]);

	/**
	 * Attempt to auto login with the stored token
	 */
	useEffect(() => {
		const attemptAutoLogin = async () => {
			const accessToken = tokenStorageValue;

			if (isTokenValid(accessToken)) {
				try {
					/**
					 * Sign in with the token
					 */
					const response = await authSignInWithToken(accessToken);

					if (!response.ok) {
						throw new Error(`HTTP error! status: ${response.status}`);
					}

					const responseData = await response.json();

					// Handle the nested structure from the API
					if (responseData.success && responseData.data && responseData.data.user) {
						const { user } = responseData.data;

						// Create a proper user object with the right structure
						const userData: User = {
							id: user.id.toString(),
							role: user.role,
							displayName: user.displayName || user.name,
							email: user.username
						};

						// If pages are available in the response, update navigation
						if (user.pages) {
							dispatch(
								setNavigation([
									{
										id: 'applications',
										title: 'Applications',
										translate: 'APPLICATIONS',
										type: 'group',
										icon: 'apps',
										children: user.pages
									}
								])
							);
						}

						return userData;
					}

					// Fallback to the old format if needed
					const userData = responseData as User;
					return userData;
				} catch {
					return false;
				}
			}

			return false;
		};

		if (!authState.isAuthenticated) {
			attemptAutoLogin().then((userData) => {
				if (userData) {
					setAuthState({
						authStatus: 'authenticated',
						isAuthenticated: true,
						user: userData
					});
				} else {
					removeTokenStorageValue();
					removeGlobalHeaders(['Authorization']);
					setAuthState({
						authStatus: 'unauthenticated',
						isAuthenticated: false,
						user: null
					});
				}
			});
		}
		// eslint-disable-next-line
	}, [authState.isAuthenticated]);

	/**
	 * Sign in
	 */
	const signIn: JwtAuthContextType['signIn'] = useCallback(
		async (credentials) => {
			try {
				const response = await authSignIn(credentials);

				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}

				const responseData = await response.json();

				// Handle the nested structure from the API
				if (responseData.success && responseData.data && responseData.data.user) {
					const { user } = responseData.data;
					const access_token = responseData.data.access_token || responseData.data.token;

					// Create a proper user object with the right structure
					const userData: User = {
						id: user.id.toString(),
						role: user.role, // Use the roles array directly
						displayName: user.displayName || user.name,
						email: user.username
					};

					// If pages are available in the response, update navigation
					if (user.pages) {
						dispatch(
							setNavigation([
								{
									id: 'applications',
									title: 'Applications',
									translate: 'APPLICATIONS',
									type: 'group',
									icon: 'apps',
									children: user.pages
								}
							])
						);
					}

					setAuthState({
						authStatus: 'authenticated',
						isAuthenticated: true,
						user: userData
					});

					setTokenStorageValue(access_token);
					setGlobalHeaders({ Authorization: `Bearer ${access_token}` });
				}

				return response;
			} catch (error) {
				console.error('Sign in error:', error);
				throw error;
			}
		},
		[dispatch, setTokenStorageValue]
	);

	/**
	 * Sign out
	 */
	const signOut: JwtAuthContextType['signOut'] = useCallback(() => {
		removeTokenStorageValue();
		removeGlobalHeaders(['Authorization']);
		setAuthState({
			authStatus: 'unauthenticated',
			isAuthenticated: false,
			user: null
		});
	}, [removeTokenStorageValue]);

	/**
	 * Update user
	 */
	const updateUser: JwtAuthContextType['updateUser'] = useCallback(async (_user) => {
		try {
			return await authUpdateDbUser(_user);
		} catch (error) {
			console.error('Error updating user:', error);
			return Promise.reject(error);
		}
	}, []);

	/**
	 * Refresh access token
	 */
	const refreshToken: JwtAuthContextType['refreshToken'] = useCallback(async () => {
		const response = await authRefreshToken();

		if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

		return response;
	}, []);

	/**
	 * Auth Context Value
	 */
	const authContextValue = useMemo(
		() =>
			({
				...authState,
				signIn,
				signOut,
				updateUser,
				refreshToken
			}) as JwtAuthContextType,
		[authState, signIn, signOut, updateUser, refreshToken]
	);

	/**
	 * Expose methods to the FuseAuthProvider
	 */
	useImperativeHandle(ref, () => ({
		signOut,
		updateUser
	}));

	/**
	 * Intercept fetch requests to refresh the access token
	 */
	const interceptFetch = useCallback(() => {
		const { fetch: originalFetch } = window;

		window.fetch = async (...args) => {
			const [resource, config] = args;
			const response = await originalFetch(resource, config);
			const newAccessToken = response.headers.get('New-Access-Token');

			if (newAccessToken) {
				setGlobalHeaders({ Authorization: `Bearer ${newAccessToken}` });
				setTokenStorageValue(newAccessToken);
			}

			if (response.status === 401) {
				signOut();

				console.error('Unauthorized request. User was signed out.');
			}

			return response;
		};
	}, [setTokenStorageValue, signOut]);

	useEffect(() => {
		if (authState.isAuthenticated) {
			interceptFetch();
		}
	}, [authState.isAuthenticated, interceptFetch]);

	return <JwtAuthContext value={authContextValue}>{children}</JwtAuthContext>;
}

export default JwtAuthProvider;
