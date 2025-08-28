import React from 'react'
import {
  // Layout Components
  Box,
  Container,
  Grid,
  Paper,
  Stack,
  Divider,

  // Typography
  Typography,

  // Form Components
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Switch,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  FormGroup,
  Select,
  MenuItem,
  InputLabel,
  Slider,
  Rating,
  Autocomplete,

  // Data Display
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Avatar,
  Chip,
  Badge,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemIcon,
  ListItemButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,

  // Navigation
  AppBar,
  Toolbar,
  Drawer,
  Tabs,
  Tab,
  Breadcrumbs,
  Link,
  Menu,

  // Feedback
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  LinearProgress,
  Skeleton,
  Tooltip,

  // Input & Actions
  IconButton,
  Fab,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Sort as SortIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Print as PrintIcon,
  Share as ShareIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Close as CloseIcon,
  Check as CheckIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Error as ErrorIcon,
} from '@mui/icons-material'

// Export all Material-UI components for easy access
export {
  // Layout
  Box,
  Container,
  Grid,
  Paper,
  Stack,
  Divider,

  // Typography
  Typography,

  // Forms
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Switch,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  FormGroup,
  Select,
  MenuItem,
  InputLabel,
  Slider,
  Rating,
  Autocomplete,

  // Data Display
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Avatar,
  Chip,
  Badge,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemIcon,
  ListItemButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,

  // Navigation
  AppBar,
  Toolbar,
  Drawer,
  Tabs,
  Tab,
  Breadcrumbs,
  Link,
  Menu,

  // Feedback
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  LinearProgress,
  Skeleton,
  Tooltip,

  // Input & Actions
  IconButton,
  Fab,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
}

// Export all icons for easy access
export {
  AddIcon,
  EditIcon,
  DeleteIcon,
  SearchIcon,
  FilterIcon,
  SortIcon,
  RefreshIcon,
  DownloadIcon,
  UploadIcon,
  PrintIcon,
  ShareIcon,
  FavoriteIcon,
  FavoriteBorderIcon,
  VisibilityIcon,
  VisibilityOffIcon,
  CloseIcon,
  CheckIcon,
  WarningIcon,
  InfoIcon,
  ErrorIcon,
}

// Common component interfaces
export interface TableColumn {
  id: string
  label: string
  minWidth?: number
  align?: 'left' | 'right' | 'center'
  format?: (value: any) => string
}

export interface TableData {
  [key: string]: any
}

// Pre-configured components for common use cases
export const ActionButton = ({
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  startIcon,
  endIcon,
  children,
  ...props
}: any) => (
  <Button
    variant={variant}
    color={color}
    size={size}
    startIcon={startIcon}
    endIcon={endIcon}
    {...props}
  >
    {children}
  </Button>
)

export const PrimaryButton = (props: any) => (
  <ActionButton variant="contained" color="primary" {...props} />
)

export const SecondaryButton = (props: any) => (
  <ActionButton variant="outlined" color="secondary" {...props} />
)

export const DangerButton = (props: any) => (
  <ActionButton variant="outlined" color="error" {...props} />
)

export const SuccessButton = (props: any) => (
  <ActionButton variant="contained" color="success" {...props} />
)

export const InfoButton = (props: any) => (
  <ActionButton variant="text" color="info" {...props} />
)

// Form field components
export const FormTextField = ({
  fullWidth = true,
  variant = 'outlined',
  size = 'medium',
  ...props
}: any) => (
  <TextField
    fullWidth={fullWidth}
    variant={variant}
    size={size}
    {...props}
  />
)

export const FormSelect = ({
  fullWidth = true,
  variant = 'outlined',
  size = 'medium',
  label,
  children,
  ...props
}: any) => (
  <FormControl fullWidth={fullWidth} variant={variant} size={size}>
    <InputLabel>{label}</InputLabel>
    <Select label={label} {...props}>
      {children}
    </Select>
  </FormControl>
)

// Card components
export const InfoCard = ({
  title,
  content,
  actions,
  elevation = 1,
  ...props
}: any) => (
  <Card elevation={elevation} {...props}>
    <CardContent>
      {title && (
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
      )}
      {content}
    </CardContent>
    {actions && <CardActions>{actions}</CardActions>}
  </Card>
)

export const ActionCard = ({
  title,
  content,
  actions,
  elevation = 2,
  ...props
}: any) => (
  <InfoCard
    title={title}
    content={content}
    actions={actions}
    elevation={elevation}
    {...props}
  />
)

// Table components
export const DataTable = ({
  columns,
  data,
  page = 0,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  ...props
}: any) => (
  <Paper sx={{ width: '100%', overflow: 'hidden' }}>
    <TableContainer sx={{ maxHeight: 440 }}>
      <Table stickyHeader aria-label="sticky table">
        <TableHead>
          <TableRow>
            {columns.map((column: TableColumn) => (
              <TableCell
                key={column.id}
                align={column.align}
                style={{ minWidth: column.minWidth }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data
            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            .map((row: TableData, index: number) => {
              return (
                <TableRow hover role="checkbox" tabIndex={-1} key={index}>
                  {columns.map((column: TableColumn) => {
                    const value = row[column.id]
                    return (
                      <TableCell key={column.id} align={column.align}>
                        {column.format ? column.format(value) : value}
                      </TableCell>
                    )
                  })}
                </TableRow>
              )
            })}
        </TableBody>
      </Table>
    </TableContainer>
    <TablePagination
      rowsPerPageOptions={[10, 25, 100]}
      component="div"
      count={data.length}
      rowsPerPage={rowsPerPage}
      page={page}
      onPageChange={onPageChange}
      onRowsPerPageChange={onRowsPerPageChange}
    />
  </Paper>
)

// Alert components
export const SuccessAlert = ({ message, ...props }: any) => (
  <Alert severity="success" {...props}>
    {message}
  </Alert>
)

export const ErrorAlert = ({ message, ...props }: any) => (
  <Alert severity="error" {...props}>
    {message}
  </Alert>
)

export const WarningAlert = ({ message, ...props }: any) => (
  <Alert severity="warning" {...props}>
    {message}
  </Alert>
)

export const InfoAlert = ({ message, ...props }: any) => (
  <Alert severity="info" {...props}>
    {message}
  </Alert>
)

// Loading components
export const LoadingSpinner = ({ size = 40, ...props }: any) => (
  <Box display="flex" justifyContent="center" alignItems="center" p={2}>
    <CircularProgress size={size} {...props} />
  </Box>
)

export const LoadingBar = ({ ...props }: any) => (
  <LinearProgress {...props} />
)

export const LoadingSkeleton = ({ variant = 'rectangular', width, height, ...props }: any) => (
  <Skeleton variant={variant} width={width} height={height} {...props} />
)

// Dialog components
export const ConfirmDialog = ({
  open,
  title,
  content,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  ...props
}: any) => (
  <Dialog open={open} onClose={onCancel} {...props}>
    <DialogTitle>{title}</DialogTitle>
    <DialogContent>{content}</DialogContent>
    <DialogActions>
      <Button onClick={onCancel}>{cancelText}</Button>
      <Button onClick={onConfirm} variant="contained" color="primary">
        {confirmText}
      </Button>
    </DialogActions>
  </Dialog>
)

export const InfoDialog = ({
  open,
  title,
  content,
  onClose,
  closeText = 'Close',
  ...props
}: any) => (
  <Dialog open={open} onClose={onClose} {...props}>
    <DialogTitle>{title}</DialogTitle>
    <DialogContent>{content}</DialogContent>
    <DialogActions>
      <Button onClick={onClose} variant="contained">
        {closeText}
      </Button>
    </DialogActions>
  </Dialog>
)

// Utility components
export const PageHeader = ({ title, subtitle, actions, ...props }: any) => (
  <Box sx={{ mb: 3 }} {...props}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
      <Typography variant="h4" component="h1">
        {title}
      </Typography>
      {actions && <Box>{actions}</Box>}
    </Box>
    {subtitle && (
      <Typography variant="body1" color="text.secondary">
        {subtitle}
      </Typography>
    )}
  </Box>
)

export const SectionHeader = ({ title, subtitle, actions, ...props }: any) => (
  <Box sx={{ mb: 2 }} {...props}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
      <Typography variant="h6" component="h2">
        {title}
      </Typography>
      {actions && <Box>{actions}</Box>}
    </Box>
    {subtitle && (
      <Typography variant="body2" color="text.secondary">
        {subtitle}
      </Typography>
    )}
  </Box>
)

export const EmptyState = ({
  title,
  description,
  icon,
  action,
  ...props
}: any) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      py: 8,
      textAlign: 'center',
    }}
    {...props}
  >
    {icon && <Box sx={{ mb: 2, fontSize: 64, color: 'text.secondary' }}>{icon}</Box>}
    <Typography variant="h6" gutterBottom>
      {title}
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
      {description}
    </Typography>
    {action && action}
  </Box>
)
