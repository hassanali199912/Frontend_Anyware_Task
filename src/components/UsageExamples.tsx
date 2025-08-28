import React, { useState } from 'react'
import {
  // Pre-configured components
  PrimaryButton,
  SecondaryButton,
  DangerButton,
  SuccessButton,
  InfoButton,
  FormTextField,
  FormSelect,
  InfoCard,
  ActionCard,
  DataTable,
  PageHeader,
  SectionHeader,
  EmptyState,
  SuccessAlert,
  ErrorAlert,
  WarningAlert,
  InfoAlert,
  LoadingSpinner,
  LoadingBar,
  LoadingSkeleton,
  ConfirmDialog,
  InfoDialog,
} from './MUIComponents'
import {
  // Basic components
  Box,
  Grid,
  Typography,
  MenuItem,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
} from '@mui/material'
import {

  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material'

// Example data for the table
const sampleData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Moderator', status: 'Active' },
]

const tableColumns = [
  { id: 'name', label: 'Name', minWidth: 170 },
  { id: 'email', label: 'Email', minWidth: 200 },
  { id: 'role', label: 'Role', minWidth: 100 },
  { id: 'status', label: 'Status', minWidth: 100 },
  { id: 'actions', label: 'Actions', minWidth: 120, align: 'center' as const },
]

export const UsageExamples: React.FC = () => {
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false)
  const [openInfoDialog, setOpenInfoDialog] = useState(false)
  const [openSnackbar, setOpenSnackbar] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error' | 'warning' | 'info'>('success')
  const [loading, setLoading] = useState(false)
  const [tablePage, setTablePage] = useState(0)
  const [tableRowsPerPage, setTableRowsPerPage] = useState(10)

  const handleShowSnackbar = (message: string, severity: 'success' | 'error' | 'warning' | 'info') => {
    setSnackbarMessage(message)
    setSnackbarSeverity(severity)
    setOpenSnackbar(true)
  }

  const handleSimulateLoading = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 3000)
  }

  const handleTablePageChange = (event: unknown, newPage: number) => {
    setTablePage(newPage)
  }

  const handleTableRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTableRowsPerPage(parseInt(event.target.value, 10))
    setTablePage(0)
  }

  // Enhanced table data with actions
  const enhancedData = sampleData.map(row => ({
    ...row,
    actions: (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <Tooltip title="Edit">
          <IconButton size="small" color="primary">
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton
            size="small"
            color="error"
            onClick={() => setOpenConfirmDialog(true)}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </Box>
    )
  }))

  return (
    <Box sx={{ p: 3 }}>
      {/* Page Header Example */}
      <PageHeader
        title="Material-UI Components Usage"
        subtitle="Examples of how to use the pre-configured components"
        actions={
          <Box sx={{ display: 'flex', gap: 1 }}>
            <PrimaryButton startIcon={<AddIcon />}>
              Add New
            </PrimaryButton>
            <SecondaryButton startIcon={<RefreshIcon />}>
              Refresh
            </SecondaryButton>
          </Box>
        }
      />

      <Grid container spacing={3}>
        {/* Button Examples */}
        <Grid itemID='buttons' marginBlock={6} component="div">
          <SectionHeader title="Button Components" />
          <InfoCard
            title="Pre-configured Buttons"
            content={
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <PrimaryButton>Primary Button</PrimaryButton>
                <SecondaryButton>Secondary Button</SecondaryButton>
                <SuccessButton>Success Button</SuccessButton>
                <DangerButton>Danger Button</DangerButton>
                <InfoButton>Info Button</InfoButton>
              </Box>
            }
            actions={
              <Box sx={{ display: 'flex', gap: 1 }}>
                <PrimaryButton size="small">Small</PrimaryButton>
                <PrimaryButton size="large">Large</PrimaryButton>
              </Box>
            }
          />
        </Grid>

        {/* Form Examples */}
        <Grid itemID='form-example' marginBlock={6} component="div">
          <SectionHeader title="Form Components" />
          <InfoCard
            title="Form Fields"
            content={
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormTextField label="Name" placeholder="Enter your name" />
                <FormTextField label="Email" type="email" placeholder="Enter your email" />
                <FormSelect label="Role" defaultValue="">
                  <MenuItem value="">Select a role</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="moderator">Moderator</MenuItem>
                </FormSelect>
              </Box>
            }
          />
        </Grid>

        {/* Alert Examples */}
        <Grid itemID='alert-example' marginBlock={6} component="div">
          <SectionHeader title="Alert Components" />
          <InfoCard
            title="Different Alert Types"
            content={
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <SuccessAlert message="This is a success message!" />
                <ErrorAlert message="This is an error message!" />
                <WarningAlert message="This is a warning message!" />
                <InfoAlert message="This is an info message!" />
              </Box>
            }
            actions={
              <Box sx={{ display: 'flex', gap: 1 }}>
                <PrimaryButton onClick={() => handleShowSnackbar('Success message!', 'success')}>
                  Show Success
                </PrimaryButton>
                <DangerButton onClick={() => handleShowSnackbar('Error message!', 'error')}>
                  Show Error
                </DangerButton>
              </Box>
            }
          />
        </Grid>

        {/* Loading Examples */}
        <Grid itemID='loading-example' marginBlock={6} component="div">
          <SectionHeader title="Loading Components" />
          <InfoCard
            title="Loading States"
            content={
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {loading ? (
                  <>
                    <LoadingBar />
                    <LoadingSpinner size={60} />
                  </>
                ) : (
                  <>
                    <LoadingSkeleton variant="rectangular" width="100%" height={20} />
                    <LoadingSkeleton variant="circular" width={60} height={60} />
                    <LoadingSkeleton variant="text" width="80%" />
                  </>
                )}
              </Box>
            }
            actions={
              <PrimaryButton onClick={handleSimulateLoading}>
                {loading ? 'Loading...' : 'Simulate Loading'}
              </PrimaryButton>
            }
          />
        </Grid>

        {/* Table Example */}
        <Grid itemID='table-example' marginBlock={6} component="div">
          <SectionHeader title="Data Table Component" />
          <DataTable
            columns={tableColumns}
            data={enhancedData}
            page={tablePage}
            rowsPerPage={tableRowsPerPage}
            onPageChange={handleTablePageChange}
            onRowsPerPageChange={handleTableRowsPerPageChange}
          />
        </Grid>

        {/* Card Examples */}
        <Grid itemID='card-example' marginBlock={6} component="div">
          <SectionHeader title="Card Components" />
          <ActionCard
            title="Action Card"
            content={
              <Typography variant="body2" color="text.secondary">
                This is an action card with elevated shadow and action buttons below.
              </Typography>
            }
            actions={
              <Box sx={{ display: 'flex', gap: 1 }}>
                <PrimaryButton size="small">Action 1</PrimaryButton>
                <SecondaryButton size="small">Action 2</SecondaryButton>
              </Box>
            }
          />
        </Grid>

        {/* Empty State Example */}
        <Grid itemID='empty-state-example' marginBlock={6} component="div">
          <SectionHeader title="Empty State Component" />
          <InfoCard
            content={
              <EmptyState
                title="No Data Available"
                description="There are currently no items to display. Click the button below to add some data."
                icon="📊"
                action={
                  <PrimaryButton startIcon={<AddIcon />}>
                    Add Data
                  </PrimaryButton>
                }
              />
            }
          />
        </Grid>

        {/* Dialog Examples */}
        <Grid itemID='dialog-example' marginBlock={6} component="div">
          <SectionHeader title="Dialog Components" />
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <PrimaryButton onClick={() => setOpenConfirmDialog(true)}>
              Open Confirm Dialog
            </PrimaryButton>
            <SecondaryButton onClick={() => setOpenInfoDialog(true)}>
              Open Info Dialog
            </SecondaryButton>
          </Box>
        </Grid>
      </Grid>

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={openConfirmDialog}
        title="Confirm Action"
        content="Are you sure you want to delete this item? This action cannot be undone."
        onConfirm={() => {
          setOpenConfirmDialog(false)
          handleShowSnackbar('Item deleted successfully!', 'success')
        }}
        onCancel={() => setOpenConfirmDialog(false)}
        confirmText="Delete"
        cancelText="Cancel"
      />

      {/* Info Dialog */}
      <InfoDialog
        open={openInfoDialog}
        title="Information"
        content="This is an informational dialog that provides details about an action or feature."
        onClose={() => setOpenInfoDialog(false)}
        closeText="Got it"
      />

      {/* Snackbar */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity={snackbarSeverity}
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default UsageExamples
