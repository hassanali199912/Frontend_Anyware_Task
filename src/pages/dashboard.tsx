import { useState } from "react";
import { Box, Container } from "@mui/material";
import Sidebar from "../shared/layout/Sidebar";
import Header from "../shared/layout/Header";
import { Outlet } from "react-router-dom";
import type { RootState } from "@/shared/store";
import { useSelector } from "react-redux";

const Dashboard = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const handleToggleSidebar = () => {
        setMobileOpen(!mobileOpen);
    };
    const { user } = useSelector((state: RootState) => state.auth);

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f5f5f5" }}>

            <Sidebar isOpen={mobileOpen} onClose={() => setMobileOpen(false)} isAdmin={user?.role === "ADMIN"} />


            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    overflow: "auto",
                }}
            >
                <Header onToggleSidebar={handleToggleSidebar} name={user?.fname + " " + user?.lname} />
                <Container
                    maxWidth={false}
                    sx={{
                        mt: 1,
                        mb: 4,
                        px: { xs: 2, sm: 3 },
                        pt: 2,
                    }}
                >
                    <Outlet />
                </Container>
            </Box>
        </Box>
    );
};

export default Dashboard;
