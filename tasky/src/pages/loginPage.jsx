import { useContext, useState } from "react";
import { Navigate, useLocation, Link } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { Container, Paper, Typography, TextField, Button, Stack, Link as MuiLink } from "@mui/material";

const LoginPage = () => {
    const context = useContext(AuthContext);
    const location = useLocation();

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    const login = (e) => {
        e.preventDefault();
        context.authenticate(userName, password);
    };

    // Go back to the page the user asked for, or "/" by default
    const from = location.state?.from?.pathname || "/";

    if (context.isAuthenticated === true) {
        return <Navigate to={from} />;
    }

    return (
        <Container maxWidth="xs">
            <Paper elevation={6} sx={{ p: 4, mt: 4, borderRadius: 3, borderTop: "6px solid gray" }}>
                <Stack component="form" spacing={2} onSubmit={login}>
                    <Typography variant="h4" component="h2" align="center">
                        Welcome back
                    </Typography>

                    <Typography align="center" color="text.secondary">
                        Log in to view your tasks
                    </Typography>

                    <TextField
                        label="User name"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        autoComplete="username"
                        required
                        fullWidth
                    />

                    <TextField
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                        fullWidth
                    />

                    <Button type="submit" variant="contained" size="large" fullWidth>
                        Log in
                    </Button>

                    <Typography align="center">
                        Not registered?{" "}
                        <MuiLink component={Link} to="/signup">
                            Sign up!
                        </MuiLink>
                    </Typography>
                </Stack>
            </Paper>
        </Container>
    );
};

export default LoginPage;