import DemoContent from '@fuse/core/DemoContent';
import FusePageSimple from '@fuse/core/FusePageSimple';
import { useTranslation } from 'react-i18next';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';

const Root = styled(FusePageSimple)(({ theme }) => ({
	'& .FusePageSimple-header': {
		backgroundColor: theme.vars.palette.background.paper,
		borderBottomWidth: 1,
		borderStyle: 'solid',
		borderColor: theme.vars.palette.divider
	},
	'& .FusePageSimple-content': {},
	'& .FusePageSimple-sidebarHeader': {},
	'& .FusePageSimple-sidebarContent': {}
}));

function Example() {
	const { t } = useTranslation('examplePage');

	return (
		<Root
			header={
				<div className="p-6">
					<h4>{t('TITLE')}</h4>
				</div>
			}
			content={
				<div className="p-6">
					<Paper className="p-6 mb-6 flex items-center">
						<FuseSvgIcon
							className="text-48 mr-4"
							color="action"
						>
							heroicons-outline:shield-check
						</FuseSvgIcon>
						<div>
							<Typography className="text-2xl font-semibold">Superadmin Access Only</Typography>
							<Typography className="text-md mt-2">
								This page is only accessible to users with superadmin privileges.
							</Typography>
						</div>
					</Paper>

					<h4>Example Content</h4>
					<br />
					<DemoContent />
				</div>
			}
		/>
	);
}

export default Example;
