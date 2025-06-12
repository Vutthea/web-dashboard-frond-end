import FuseScrollbars from '@fuse/core/FuseScrollbars';
import { styled } from '@mui/material/styles';
import clsx from 'clsx';
import { memo } from 'react';
// import Navigation from 'src/components/theme-layouts/components/navigation/Navigation';
import UserMenu from 'src/components/theme-layouts/components/UserMenu';
import { Divider, ListItem } from '@mui/material';
import NavbarPinToggleButton from 'src/components/theme-layouts/components/navbar/NavbarPinToggleButton';
import Logo from '../../../../components/Logo';
import GoToDocBox from '@/components/theme-layouts/components/GoToDocBox';
import ListSubheader from '@mui/material/ListSubheader';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import InboxIcon from '@mui/icons-material/MoveToInbox';
// import DraftsIcon from '@mui/icons-material/Drafts';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import React from 'react';
import ContactPageIcon from '@mui/icons-material/ContactPage';
// permission
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
// saleManager
import PersonIcon from '@mui/icons-material/Person';
// sale person
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import { Link } from 'react-router';

const Root = styled('div')(({ theme }) => ({
	backgroundColor: theme.vars.palette.background.default,
	color: theme.vars.palette.text.primary,
	'& ::-webkit-scrollbar-thumb': {
		boxShadow: `inset 0 0 0 20px ${'rgba(255, 255, 255, 0.24)'}`,
		...theme.applyStyles('light', {
			boxShadow: `inset 0 0 0 20px ${'rgba(0, 0, 0, 0.24)'}`
		})
	},
	'& ::-webkit-scrollbar-thumb:active': {
		boxShadow: `inset 0 0 0 20px ${'rgba(255, 255, 255, 0.37)'}`,
		...theme.applyStyles('light', {
			boxShadow: `inset 0 0 0 20px ${'rgba(0, 0, 0, 0.37)'}`
		})
	}
}));

const StyledContent = styled(FuseScrollbars)(() => ({
	overscrollBehavior: 'contain',
	overflowX: 'hidden',
	overflowY: 'auto',
	WebkitOverflowScrolling: 'touch',
	backgroundRepeat: 'no-repeat',
	backgroundSize: '100% 40px, 100% 10px',
	backgroundAttachment: 'local, scroll'
}));

type NavbarStyle2ContentProps = {
	className?: string;
};

/**
 * The navbar style 2 content.
 */
function NavbarStyle2Content(props: NavbarStyle2ContentProps) {
	const { className = '' } = props;
	// const [open, setOpen] = React.useState(true);
	// const [user, setUser] = React.useState(true);

	// const handleClick = () => {
	// 	setOpen(!open);
	// 	setUser(!user);
	// };

	const [boostPerson, setBoostPerson] = React.useState(true);

	const handleToggleBoostPerson = (e) => {
		e.stopPropagation();
		setBoostPerson((prev) => !prev);
	};

	return (
		<Root className={clsx('flex h-full flex-auto flex-col overflow-hidden', className)}>
			<div className="flex h-12 shrink-0 flex-row items-center px-3 md:h-19 gap-1.5">
				<Logo />
				<NavbarPinToggleButton className="h-8 w-8 p-0" />
			</div>

			<StyledContent
				className="flex min-h-0 flex-1 flex-col"
				option={{ suppressScrollX: true, wheelPropagation: false }}
			>
				{/* <Navigation layout="vertical" /> */}
				<List
					sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
					component="nav"
					aria-labelledby="nested-list-subheader"
					subheader={
						<ListSubheader
							component="div"
							id="nested-list-subheader"
						>
							Ninja Dashboard
						</ListSubheader>
					}
				>
					{/* Role page list */}
					<ListItem disablePadding>
						<Link
							to="/ListPage"
							className="no-underline text-gray-100"
						>
							<ListItemButton>
								<ListItemIcon>
									<ContactPageIcon />
								</ListItemIcon>
								<ListItemText primary="Page" />
							</ListItemButton>
						</Link>
					</ListItem>
					{/* Permission */}
					<ListItem disablePadding>
						<Link
							to="/permission"
							className="no-underline text-gray-100"
						>
							<ListItemButton>
								<ListItemIcon>
									<AdminPanelSettingsIcon />
								</ListItemIcon>
								<ListItemText primary="Permission" />
							</ListItemButton>
						</Link>
					</ListItem>

					{/* Sale Role */}

					<ListItem disablePadding>
						<Link
							to="/SaleManagerList"
							className="no-underline text-gray-100"
						>
							<ListItemButton>
								<ListItemIcon>
									<PersonIcon />
								</ListItemIcon>
								<ListItemText primary="Sale Manager" />
							</ListItemButton>
						</Link>
					</ListItem>
					{/* Rule SalePerson  */}
					<ListItem disablePadding>
						<Link
							to="/ListSalePerson"
							className="no-underline text-gray-100"
						>
							<ListItemButton>
								<ListItemIcon>
									<PersonAddAltIcon />
								</ListItemIcon>
								<ListItemText primary="Sale Person" />
							</ListItemButton>
						</Link>
					</ListItem>
					{/* Booster Role */}
					<ListItem disablePadding>
						<Link
							to="/BoostList"
							className="no-underline text-gray-100"
						>
							<ListItemButton>
								<ListItemIcon>
									<AdminPanelSettingsIcon />
								</ListItemIcon>
								<ListItemText primary="Boost:Manager" />
							</ListItemButton>
						</Link>
					</ListItem>
					{/* Role Boost Person */}
					<ListItemButton onClick={handleToggleBoostPerson}>
						<ListItemIcon>
							<InboxIcon />
						</ListItemIcon>
						<ListItemText primary="Boost Person" />
						{boostPerson ? <ExpandLess /> : <ExpandMore />}
					</ListItemButton>
					<Collapse
						in={boostPerson}
						timeout="auto"
						unmountOnExit
					>
						<List
							component="div"
							disablePadding
						>
							<Link
								to="/ListInfoBoost"
								className="no-underline text-gray-100"
							>
								<ListItemButton sx={{ pl: 4 }}>
									<ListItemIcon></ListItemIcon>
									<ListItemText primary="Info:Record" />
								</ListItemButton>
							</Link>
						</List>
					</Collapse>
				</List>
			</StyledContent>

			<GoToDocBox className="mx-3 my-4" />

			<Divider />

			<div className="p-1 md:p-2.5 w-full">
				<UserMenu className="w-full" />
			</div>
		</Root>
	);
}

export default memo(NavbarStyle2Content);
