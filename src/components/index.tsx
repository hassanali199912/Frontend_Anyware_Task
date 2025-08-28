import { useState } from 'react'
import {
    AppBar,
    Toolbar,
    Typography,
    Container,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    TextField,
    Box,
    Chip,
    Avatar,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Divider,
    Switch,
    FormControlLabel,
    Paper,
    Alert,
    Snackbar,
    IconButton,
    Fab,
    Badge,
    Tabs,
    Tab,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    LinearProgress,
    CircularProgress,
    Rating,
    Slider,
    Menu,
    MenuItem,
    Tooltip,
    Drawer,
    ListItemIcon,
} from '@mui/material'
import {
    Add as AddIcon,
    Home as HomeIcon,
    Person as PersonIcon,
    Settings as SettingsIcon,
    Notifications as NotificationsIcon,
    Delete as DeleteIcon,
    Edit as EditIcon,
    Menu as MenuIcon,
} from '@mui/icons-material'
import { UsageExamples } from './UsageExamples'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
};

function TabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    )
}

function Index() {
    const [text, setText] = useState('')
    const [rating, setRating] = useState<number | null>(2)
    const [sliderValue, setSliderValue] = useState<number>(30)
    const [switchChecked, setSwitchChecked] = useState(false)
    const [tabValue, setTabValue] = useState(0)
    const [openDialog, setOpenDialog] = useState(false)
    const [openSnackbar, setOpenSnackbar] = useState(false)
    const [openDrawer, setOpenDrawer] = useState(false)
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue)
    }

    const handleMenuClose = () => {
        setAnchorEl(null)
    }

    const sampleUsers = [
        { name: 'John Doe', email: 'john@example.com', avatar: 'J' },
        { name: 'Jane Smith', email: 'jane@example.com', avatar: 'J' },
        { name: 'Bob Johnson', email: 'bob@example.com', avatar: 'B' },
    ]

    return (
        <Box sx={{ flexGrow: 1 }}>
            {/* App Bar */}
            <AppBar position="static">
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 2 }}
                        onClick={() => setOpenDrawer(true)}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        Material-UI Showcase
                    </Typography>
                    <IconButton color="inherit">
                        <Badge badgeContent={4} color="error">
                            <NotificationsIcon />
                        </Badge>
                    </IconButton>
                    <IconButton color="inherit">
                        <PersonIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* Drawer */}
            <Drawer anchor="left" open={openDrawer} onClose={() => setOpenDrawer(false)}>
                <Box sx={{ width: 250 }} role="presentation">
                    <List>
                        <ListItem component="div">
                            <ListItemIcon>
                                <HomeIcon />
                            </ListItemIcon>
                            <ListItemText primary="Home" />
                        </ListItem>
                        <ListItem component="div">
                            <ListItemIcon>
                                <PersonIcon />
                            </ListItemIcon>
                            <ListItemText primary="Profile" />
                        </ListItem>
                        <ListItem component="div">
                            <ListItemIcon>
                                <SettingsIcon />
                            </ListItemIcon>
                            <ListItemText primary="Settings" />
                        </ListItem>
                    </List>
                </Box>
            </Drawer>

            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                {/* Tabs */}
                <Paper sx={{ width: '100%', mb: 3 }}>
                    <Tabs value={tabValue} onChange={handleTabChange} aria-label="basic tabs example">
                        <Tab label="Components" />
                        <Tab label="Forms" />
                        <Tab label="Data" />
                        <Tab label="Usage Examples" />
                    </Tabs>
                </Paper>

                {/* Tab Panel 1: Components */}
                <TabPanel value={tabValue} index={0}>
                    <Grid container spacing={3}>
                        {/* Buttons */}
                        <Grid itemID='buttons' marginBlock={6} component="div">
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Buttons
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                        <Button variant="contained">Primary</Button>
                                        <Button variant="outlined">Secondary</Button>
                                        <Button variant="text">Text</Button>
                                        <Button variant="contained" color="secondary">
                                            Secondary
                                        </Button>
                                        <Button variant="contained" disabled>
                                            Disabled
                                        </Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Text Fields */}
                        <Grid itemID='text-fields' marginBlock={6} component="div">
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Text Fields
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        label="Standard"
                                        variant="outlined"
                                        value={text}
                                        onChange={(e) => setText(e.target.value)}
                                        sx={{ mb: 2 }}
                                    />
                                    <TextField
                                        fullWidth
                                        label="Filled"
                                        variant="filled"
                                        sx={{ mb: 2 }}
                                    />
                                    <TextField
                                        fullWidth
                                        label="Standard"
                                        variant="standard"
                                    />
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Chips */}
                        <Grid itemID='chips' marginBlock={6} component="div">
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Chips
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                        <Chip label="Basic" />
                                        <Chip label="Clickable" onClick={() => { }} />
                                        <Chip label="Deletable" onDelete={() => { }} />
                                        <Chip label="Primary" color="primary" />
                                        <Chip label="Secondary" color="secondary" />
                                        <Chip avatar={<Avatar>M</Avatar>} label="Avatar" />
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Progress Indicators */}
                        <Grid itemID='progress-indicators' marginBlock={6} component="div">
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Progress Indicators
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <LinearProgress variant="determinate" value={70} />
                                        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                            <CircularProgress />
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Rating and Slider */}
                        <Grid itemID='rating-and-slider' marginBlock={6} component="div">
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Rating & Slider
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <Rating
                                            value={rating}
                                            onChange={(event, newValue) => setRating(newValue)}
                                        />
                                        <Typography gutterBottom>Slider: {sliderValue}</Typography>
                                        <Slider
                                            value={sliderValue}
                                            onChange={(event, newValue) => setSliderValue(newValue as number)}
                                            aria-label="Volume"
                                        />
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Switch */}
                        <Grid itemID='switch' marginBlock={6} component="div">
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Switch
                                    </Typography>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={switchChecked}
                                                onChange={(e) => setSwitchChecked(e.target.checked)}
                                            />
                                        }
                                        label="Toggle Switch"
                                    />
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </TabPanel>

                {/* Tab Panel 2: Forms */}
                <TabPanel value={tabValue} index={1}>
                    <Grid container spacing={3}>
                        <Grid itemID='form-example' marginBlock={6} component="div">
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Form Example
                                    </Typography>
                                    <Grid container spacing={2}>
                                        <Grid itemID='first-name' marginBlock={6} component="div">
                                            <TextField fullWidth label="First Name" variant="outlined" />
                                        </Grid>
                                        <Grid itemID='last-name' marginBlock={6} component="div">
                                            <TextField fullWidth label="Last Name" variant="outlined" />
                                        </Grid>
                                        <Grid itemID='email' marginBlock={6} component="div">
                                            <TextField fullWidth label="Email" variant="outlined" type="email" />
                                        </Grid>
                                        <Grid itemID='message' marginBlock={6} component="div">
                                            <TextField fullWidth label="Message" variant="outlined" multiline rows={4} />
                                        </Grid>
                                        <Grid itemID='actions' marginBlock={6} component="div">
                                            <Box sx={{ display: 'flex', gap: 2 }}>
                                                <Button variant="contained" onClick={() => setOpenSnackbar(true)}>
                                                    Submit
                                                </Button>
                                                <Button variant="outlined">Reset</Button>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid itemID='actions' marginBlock={6} component="div">
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Actions
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <Button
                                            variant="contained"
                                            startIcon={<AddIcon />}
                                            onClick={() => setOpenDialog(true)}
                                        >
                                            Open Dialog
                                        </Button>
                                        <Button variant="outlined" startIcon={<EditIcon />}>
                                            Edit
                                        </Button>
                                        <Button variant="outlined" color="error" startIcon={<DeleteIcon />}>
                                            Delete
                                        </Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </TabPanel>

                {/* Tab Panel 3: Data */}
                <TabPanel value={tabValue} index={2}>
                    <Grid container spacing={3}>
                        <Grid itemID='user-list' marginBlock={6} component="div">
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        User List
                                    </Typography>
                                    <List>
                                        {sampleUsers.map((user, index) => (
                                            <Box key={index}>
                                                <ListItem>
                                                    <ListItemAvatar>
                                                        <Avatar>{user.avatar}</Avatar>
                                                    </ListItemAvatar>
                                                    <ListItemText
                                                        primary={user.name}
                                                        secondary={user.email}
                                                    />
                                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                                        <Tooltip title="Edit">
                                                            <IconButton size="small">
                                                                <EditIcon />
                                                            </IconButton>
                                                        </Tooltip>
                                                        <Tooltip title="Delete">
                                                            <IconButton size="small" color="error">
                                                                <DeleteIcon />
                                                            </IconButton>
                                                        </Tooltip>
                                                    </Box>
                                                </ListItem>
                                                {index < sampleUsers.length - 1 && <Divider />}
                                            </Box>
                                        ))}
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </TabPanel>

                {/* Tab Panel 4: Usage Examples */}
                <TabPanel value={tabValue} index={3}>
                    <UsageExamples />
                </TabPanel>
            </Container>

            {/* Floating Action Button */}
            <Fab
                color="primary"
                aria-label="add"
                sx={{ position: 'fixed', bottom: 16, right: 16 }}
                onClick={() => setOpenSnackbar(true)}
            >
                <AddIcon />
            </Fab>

            {/* Dialog */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
                <DialogTitle>Sample Dialog</DialogTitle>
                <DialogContent>
                    <Typography>
                        This is a sample dialog that demonstrates Material-UI's dialog component.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button onClick={() => setOpenDialog(false)} variant="contained">
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar
                open={openSnackbar}
                autoHideDuration={6000}
                onClose={() => setOpenSnackbar(false)}
            >
                <Alert onClose={() => setOpenSnackbar(false)} severity="success" sx={{ width: '100%' }}>
                    Action completed successfully!
                </Alert>
            </Snackbar>

            {/* Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
                <MenuItem onClick={handleMenuClose}>My account</MenuItem>
                <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
            </Menu>
        </Box>
    )
}

export default Index
