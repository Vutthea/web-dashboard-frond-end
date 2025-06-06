/**
 * Role-based access control configuration
 */
const authRoles = {
	example: ['accountant', 'superAdmin'],
	example2: ['saleManager', 'superAdmin'],
	onlyGuest: []
};

export type UserRoleType = keyof typeof authRoles;

export default authRoles;
