import { useState } from 'react';
import JwtSignInForm from '@auth/services/jwt/components/JwtSignInForm';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';

/**
 * JWT Sign In Tab for superadmin authentication
 */
function JwtSignInTab() {
	const [error, setError] = useState<string | null>(null);

	return (
		<div className="w-full">
			{error && (
				<Box className="mb-4 mt-4">
					<Alert severity="error">{error}</Alert>
				</Box>
			)}

			<Typography className="mt-8 font-medium">Sign in with your credentials</Typography>

			<JwtSignInForm onError={(message) => setError(message)} />
		</div>
	);
}

export default JwtSignInTab;
