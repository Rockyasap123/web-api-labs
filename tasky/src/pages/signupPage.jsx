import { Container, Typography, TextField, Button, Stack } from "@mui/material";
import { useState, useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../contexts/authContext";

const SignUpPage = () => {
  const context = useContext(AuthContext);

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordAgain, setPasswordAgain] = useState("");
  const [registered, setRegistered] = useState(false);
  const [error, setError] = useState("");

  const register = async () => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!userName || !passwordRegex.test(password)) {
      setError("Enter a username and a password that meets the rules above.");
      return;
    }
    if (password !== passwordAgain) {
      setError("Passwords do not match.");
      return;
    }

    const success = await context.register(userName, password);
    if (success) {
      setRegistered(true);
    } else {
      setError("Registration failed. The username may be taken.");
    }
  };

  if (registered) {
    return <Navigate to="/login" />;
  }

  return (
    <Container maxWidth="xs" sx={{ mt: 4, textAlign: "center" }}>
      <Stack spacing={2}>
        <Typography variant="h4">
          SignUp page
        </Typography>

        <Typography>
          You must register a username and password to log in.
          Usernames must be unique and passwords must contain a
          minimum of 8 characters (with at least one uppercase
          letter, one lowercase letter, one number, and one symbol).
        </Typography>

        <TextField
          label="User name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <TextField
          label="Password again"
          type="password"
          value={passwordAgain}
          onChange={(e) => setPasswordAgain(e.target.value)}
        />

        {error && <Typography color="error">{error}</Typography>}

        <Button variant="contained" onClick={register}>
          Register
        </Button>
      </Stack>
    </Container>
  );
};

export default SignUpPage;