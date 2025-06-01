/**
 * Role-based access control configuration
 */
const authRoles = {
	superAdmin: ['superAdmin'],
	accountant: ['accountant', 'superAdmin'],
	saleManager: ['saleManager', 'superAdmin'],
	salePerson: ['salePerson', 'saleManager', 'superAdmin'],
	boostManager: ['boostManager', 'superAdmin'],
	boostPerson: ['boostPerson', 'boostManager', 'superAdmin'],
	onlyGuest: []
};

export type UserRoleType = keyof typeof authRoles;

export default authRoles;
