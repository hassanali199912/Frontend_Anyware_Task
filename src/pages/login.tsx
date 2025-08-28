import { Box, Button, Container, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../shared/store/slices/authSlice";
import type { RootState } from "@/shared/store";
import { useEffect } from "react";
import { showToast } from "../shared/layout/ToasterContiner";

const AnywareText = styled(Typography)(({ theme }) => ({
    fontSize: "3rem",
    fontWeight: 700,
    color: "#fff",
    textShadow: "3px 3px 6px rgba(0,0,0,0.2)",
    fontFamily: "'Poppins', sans-serif",
    letterSpacing: "2px",
    marginBottom: theme.spacing(5),
    background: "rgba(255,255,255,0.1)",
    padding: "0.5rem 1.5rem",
    borderRadius: "16px",
    backdropFilter: "blur(5px)",
    textAlign: "center",
}));

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, isLoading, error } = useSelector((state: RootState) => state.auth);

    const handleLoginAsAdmin = async () => {
        try {

            dispatch(
                loginUser({
                    email: "newuser@user.com",
                    password: "hashedPassword123"
                }) as any
            )
        } catch (error) {
            console.error("Login failed:", error);
        }
    };

    const handleLoginAsUser = async () => {
        try {
            dispatch(
                loginUser({
                    email: "newuser2@user.com",
                    password: "hashedPassword123"
                }) as any
            )
        } catch (error) {
            console.error("Login failed:", error);
        }
    };

    useEffect(() => {
        if (error) {
            showToast.error(error);
        }
    }, [error]);

    useEffect(() => {
        if (isAuthenticated && !isLoading) {
            navigate("/dashboard");
        }
    }, [isAuthenticated, isLoading, navigate]);

    return (
        <Box
            sx={{
                width: "100%",
                height: "100vh",
                background:
                    "linear-gradient(90deg, rgba(0, 87, 126, 1) 0%, rgba(0, 205, 198, 1) 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <Container maxWidth="md" sx={{ minWidth: "sm" }}>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        textAlign: "center",
                    }}
                >
                    <AnywareText>Anyware  Task</AnywareText>

                    <Box sx={{ display: "flex", gap: 2, flexDirection: "column" }}>
                        <Button
                            size="large"
                            onClick={handleLoginAsAdmin}
                            sx={{
                                minWidth: 200,
                                py: 1.5,
                                px: 4,
                                fontWeight: 600,
                                borderRadius: 2,
                                fontSize: "1.1rem",
                                backgroundColor: "white",
                                color: "#00577E",
                                "&:hover": {
                                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                                },
                                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)",
                            }}
                            disabled={isLoading}
                        >
                            {isLoading ? "Loading..." : "Loged In As Admin"}
                        </Button>
                        <Button
                            size="large"
                            onClick={handleLoginAsUser}
                            sx={{
                                minWidth: 200,
                                py: 1.5,
                                px: 4,
                                fontWeight: 600,
                                borderRadius: 2,
                                fontSize: "1.1rem",
                                backgroundColor: "white",
                                color: "#00577E",
                                "&:hover": {
                                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                                },
                                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)",
                            }}
                            disabled={isLoading}
                        >
                            {isLoading ? "Loading..." : "Loged In As User"}
                        </Button>
                    </Box>
                </Box>
            </Container >

            <Typography
                variant="body2"
                sx={{
                    color: "rgba(255, 255, 255, 0.7)",
                    position: "absolute",
                    bottom: "20px",
                }}
            >
                By Hassan Ali Hassan
            </Typography>
        </Box >
    );
}

export default Login;
