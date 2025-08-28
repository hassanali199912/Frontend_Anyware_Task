import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    mangeUserGetAll,
    mangeUserUpdate,
    mangeUserDelete,
    mangeUserCreate
} from "../../shared/store/slices/mangeUserSlice";
import type { RootState } from "@/shared/store";
import type { User } from "@/shared/types/user";
import {
    Box,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Button,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Chip,
    Alert,
    CircularProgress,
    Tooltip
} from "@mui/material";
import {
    Edit as EditIcon,
    Delete as DeleteIcon,
    Add as AddIcon,
    Refresh as RefreshIcon
} from "@mui/icons-material";
import { toast } from "react-hot-toast";
import ConfirmDeleteDialog from "../../shared/components/ConfirmDeleteDialog";

export default function ManageUsers() {
    const { users, isLoading, error } = useSelector((state: RootState) => state.mangeUser);
    const dispatch = useDispatch<any>();
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [editForm, setEditForm] = useState({
        fname: '',
        lname: '',
        email: '',
        role: 'CODEHASH' as 'CODEHASH' | 'CODEMODE',
    });
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [createForm, setCreateForm] = useState({
        fname: '',
        lname: '',
        email: '',
        role: 'CODEHASH' as 'CODEHASH' | 'CODEMODE',
        password: ''
    });
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [editErrors, setEditErrors] = useState({
        fname: '',
        lname: '',
        email: ''
    });
    const [createErrors, setCreateErrors] = useState({
        fname: '',
        lname: '',
        email: '',
        password: ''
    });

    useEffect(() => {
        dispatch(mangeUserGetAll());
    }, [dispatch]);

    useEffect(() => {
        if (error) {
            toast.error(error);
        }
    }, [error]);

    const handleEdit = (user: User) => {
        setEditingUser(user);
        setEditForm({
            fname: user.fname,
            lname: user.lname,
            email: user.email,
            role: user.role as 'CODEHASH' | 'CODEMODE'
        });
        setEditErrors({ fname: '', lname: '', email: '' });
        setEditModalOpen(true);
    };

    const handleDelete = async (user: User) => {
        setUserToDelete(user);
        setDeleteDialogOpen(true);
    };

    const confirmDelete = async () => {
        if (!userToDelete) return;

        setIsDeleting(true);
        try {
            await dispatch(mangeUserDelete(userToDelete._id || userToDelete.email));
            toast.success('User deleted successfully');
            setUserToDelete(null);
            // Refresh user data after successful deletion
            dispatch(mangeUserGetAll());
        } catch (error) {
            toast.error('Failed to delete user');
        } finally {
            setIsDeleting(false);
        }
    };

    const handleEditSubmit = async () => {
        if (!editingUser) return;

        if (!validateEditForm()) {
            return;
        }

        try {
            const updatedUser: any = {
                ...editingUser,
                ...editForm,
            };
            await dispatch(mangeUserUpdate(updatedUser));
            toast.success('User updated successfully');
            setEditModalOpen(false);
            setEditingUser(null);
            setEditErrors({ fname: '', lname: '', email: '' });
            // Refresh user data after successful update
            dispatch(mangeUserGetAll());
        } catch (error) {
            toast.error('Failed to update user');
        }
    };

    const handleRefresh = () => {
        dispatch(mangeUserGetAll());
    };

    const handleCreate = () => {
        setCreateForm({
            fname: '',
            lname: '',
            email: '',
            role: 'CODEHASH',
            password: ''
        });
        setCreateErrors({ fname: '', lname: '', email: '', password: '' });
        setCreateModalOpen(true);
    };

    const handleCreateSubmit = async () => {
        if (!validateCreateForm()) {
            return;
        }

        try {
            await dispatch(mangeUserCreate(createForm));
            toast.success('User created successfully');
            setCreateModalOpen(false);
            setCreateForm({
                fname: '',
                lname: '',
                email: '',
                role: 'CODEHASH',
                password: ''
            });
            setCreateErrors({ fname: '', lname: '', email: '', password: '' });
            // Refresh user data after successful creation
            dispatch(mangeUserGetAll());
        } catch (error) {
            toast.error('Failed to create user');
        }
    };

    const getRoleColor = (role: string) => {
        return role === 'ADMIN' ? 'error' : 'primary';
    };

    const validateEmail = (email: string): string => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) return 'Email is required';
        if (!emailRegex.test(email)) return 'Please enter a valid email address';
        return '';
    };

    const validateField = (field: string, value: string): string => {
        if (!value.trim()) return `${field} is required`;
        return '';
    };

    const validatePassword = (password: string): string => {
        if (!password) return 'Password is required';
        if (password.length < 8) return 'Password must be at least 8 characters long';
        return '';
    };

    const validateEditForm = (): boolean => {
        const errors = {
            fname: validateField('First Name', editForm.fname),
            lname: validateField('Last Name', editForm.lname),
            email: validateEmail(editForm.email)
        };
        setEditErrors(errors);
        return !Object.values(errors).some(error => error);
    };

    const validateCreateForm = (): boolean => {
        const errors = {
            fname: validateField('First Name', createForm.fname),
            lname: validateField('Last Name', createForm.lname),
            email: validateEmail(createForm.email),
            password: validatePassword(createForm.password)
        };
        setCreateErrors(errors);
        return !Object.values(errors).some(error => error);
    };

    if (isLoading && users.length === 0) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ p: 3 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" component="h1" fontWeight="bold">
                    Manage Users
                </Typography>
                <Box>
                    <Button
                        variant="outlined"
                        startIcon={<RefreshIcon />}
                        onClick={handleRefresh}
                        sx={{ mr: 2 }}
                    >
                        Refresh
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        color="primary"
                        onClick={handleCreate}
                    >
                        Add New User
                    </Button>
                </Box>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            <Paper elevation={2} sx={{ overflow: 'hidden' }}>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: 'primary.main' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>First Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Last Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Email</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Role</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users && users.map((user, index) => (
                                <TableRow
                                    key={user._id || user.email}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? 'grey.50' : 'white',
                                        '&:hover': { backgroundColor: 'grey.100' }
                                    }}
                                >
                                    <TableCell sx={{ fontWeight: 500 }}>{user.fname}</TableCell>
                                    <TableCell sx={{ fontWeight: 500 }}>{user.lname}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={user.role}
                                            color={getRoleColor(user.role)}
                                            size="small"
                                            variant="outlined"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        {(index !== 0 && index !== 1) &&
                                            (<Box display="flex" gap={1}>
                                                <Tooltip title="Edit User">
                                                    <IconButton
                                                        color="primary"
                                                        onClick={() => handleEdit(user)}
                                                        size="small"
                                                    >
                                                        <EditIcon />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Delete User">
                                                    <IconButton
                                                        color="error"
                                                        onClick={() => handleDelete(user)}
                                                        size="small"
                                                    >
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </Tooltip>
                                            </Box>)
                                        }
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            {/* Edit User Modal */}
            <Dialog
                open={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>Edit User</DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2 }}>
                        <TextField
                            fullWidth
                            label="First Name"
                            value={editForm.fname}
                            onChange={(e) => setEditForm({ ...editForm, fname: e.target.value })}
                            margin="normal"
                            required
                            error={!!editErrors.fname}
                            helperText={editErrors.fname}
                        />
                        <TextField
                            fullWidth
                            label="Last Name"
                            value={editForm.lname}
                            onChange={(e) => setEditForm({ ...editForm, lname: e.target.value })}
                            margin="normal"
                            required
                            error={!!editErrors.lname}
                            helperText={editErrors.lname}
                        />
                        <TextField
                            fullWidth
                            label="Email"
                            value={editForm.email}
                            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                            margin="normal"
                            required
                            type="email"
                            error={!!editErrors.email}
                            helperText={editErrors.email}
                        />
                        <FormControl fullWidth margin="normal">
                            <InputLabel>Role</InputLabel>
                            <Select
                                value={createForm.role}
                                label="Role"
                                onChange={(e) => setEditForm({ ...editForm, role: e.target.value as 'CODEHASH' | 'CODEMODE' })}
                            >
                                <MenuItem value="CODEHASH">CODEHASH</MenuItem>
                                <MenuItem value="CODEMODE">CODEMODE</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditModalOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleEditSubmit}
                        variant="contained"
                        color="primary"
                        disabled={!editForm.fname || !editForm.lname || !editForm.email}
                    >
                        Save Changes
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Create User Modal */}
            <Dialog
                open={createModalOpen}
                onClose={() => setCreateModalOpen(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>Create New User</DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2 }}>
                        <TextField
                            fullWidth
                            label="First Name"
                            value={createForm.fname}
                            onChange={(e) => setCreateForm({ ...createForm, fname: e.target.value })}
                            margin="normal"
                            required
                            error={!!createErrors.fname}
                            helperText={createErrors.fname}
                        />
                        <TextField
                            fullWidth
                            label="Last Name"
                            value={createForm.lname}
                            onChange={(e) => setCreateForm({ ...createForm, lname: e.target.value })}
                            margin="normal"
                            required
                            error={!!createErrors.lname}
                            helperText={createErrors.lname}
                        />
                        <TextField
                            fullWidth
                            label="Email"
                            value={createForm.email}
                            onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                            margin="normal"
                            required
                            type="email"
                            error={!!createErrors.email}
                            helperText={createErrors.email}
                        />
                        <TextField
                            fullWidth
                            label="Password"
                            value={createForm.password}
                            onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                            margin="normal"
                            required
                            type="password"
                            error={!!createErrors.password}
                            helperText={createErrors.password}
                        />
                        <FormControl fullWidth margin="normal">
                            <InputLabel>Role</InputLabel>
                            <Select
                                value={createForm.role}
                                label="Role"
                                onChange={(e) => setCreateForm({ ...createForm, role: e.target.value as 'CODEHASH' | 'CODEMODE' })}
                            >
                                <MenuItem value="CODEHASH">CODEHASH</MenuItem>
                                <MenuItem value="CODEMODE">CODEMODE</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setCreateModalOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleCreateSubmit}
                        variant="contained"
                        color="primary"
                        disabled={!createForm.fname || !createForm.lname || !createForm.email || !createForm.password}
                    >
                        Create User
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Confirm Delete Dialog */}
            <ConfirmDeleteDialog
                open={deleteDialogOpen}
                onClose={() => {
                    setDeleteDialogOpen(false);
                    setUserToDelete(null);
                }}
                onConfirm={confirmDelete}
                title="Delete User"
                message="Are you sure you want to delete this user? This action cannot be undone."
                itemName={userToDelete ? `${userToDelete.fname} ${userToDelete.lname} (${userToDelete.email})` : ''}
                isLoading={isDeleting}
            />
        </Box>
    );
}