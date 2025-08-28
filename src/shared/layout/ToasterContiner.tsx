import toast, { Toaster } from "react-hot-toast";

export default function ToasterContiner() {
    return (
        <Toaster
            position="top-right"
            toastOptions={{
                duration: 3000,
            }} />
    )
}

export const showToast = {
    success: (message: string) => {
        toast.success(message, {
            style: {
                background: '#10b981',
                color: '#fff',
                fontWeight: '500',
            },
        });
    },

    error: (message: string) => {
        toast.error(message, {
            style: {
                background: '#ef4444',
                color: '#fff',
                fontWeight: '500',
            },
        });
    },

    warning: (message: string) => {
        toast(message, {
            icon: '⚠️',
            style: {
                background: '#f59e0b',
                color: '#fff',
                fontWeight: '500',
            },
        });
    },

    info: (message: string) => {
        toast(message, {
            icon: 'ℹ️',
            style: {
                background: '#3b82f6',
                color: '#fff',
                fontWeight: '500',
            },
        });
    },

    loading: (message: string) => {
        return toast.loading(message, {
            style: {
                background: '#6b7280',
                color: '#fff',
                fontWeight: '500',
            },
        });
    },
};