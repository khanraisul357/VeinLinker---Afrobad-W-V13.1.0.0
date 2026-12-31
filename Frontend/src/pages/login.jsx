import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
    const [credentials, setCredentials] = useState({
        email: "",
        password: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState([]);

    const updateField = (field, value) => {
        setCredentials((previous) => ({
            ...previous,
            [field]: value,
        }));

        if (errors.length > 0) {
            setErrors([]);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const newErrors = [];
        if (!credentials.email.trim()) {
            newErrors.push("Email address is required.");
        }
        if (!credentials.password) {
            newErrors.push("Password is required.");
        }

        if (newErrors.length > 0) {
            setErrors(newErrors);
            return;
        }

        // Backend login API will be connected here later
        console.log("Login attempt:", credentials);
        alert("Login UI is working. Backend API will be connected next.");
    };

    return (
        <main className="registration-page">
            <div className="form-container">
                <div className="form-card glass-card">

                    <div className="form-header">
                        <h1>
                            <i className="fas fa-sign-in-alt text-accent"></i>{" "}
                            Welcome Back
                        </h1>

                        <p>
                            Sign in to your VeinLinker account
                        </p>
                    </div>

                    {errors.length > 0 && (
                        <div className="registration-errors">
                            <div>
                                {errors.map((error, index) => (
                                    <div key={index}>
                                        <i className="fas fa-exclamation-circle"></i>
                                        <span>{error}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="form-step active">
                        <div className="form-group">
                            <label htmlFor="login_email">
                                Email Address *
                            </label>

                            <input
                                type="email"
                                id="login_email"
                                name="email"
                                className="form-control"
                                placeholder="your@email.com"
                                value={credentials.email}
                                onChange={(event) =>
                                    updateField("email", event.target.value)
                                }
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="login_password">
                                Password *
                            </label>

                            <div className="password-input-wrapper">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="login_password"
                                    name="password"
                                    className="form-control"
                                    placeholder="Enter your password"
                                    value={credentials.password}
                                    onChange={(event) =>
                                        updateField("password", event.target.value)
                                    }
                                />

                                <button
                                    type="button"
                                    className="password-toggle-btn"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    <i
                                        className={`fas ${
                                            showPassword
                                                ? "fa-eye-slash"
                                                : "fa-eye"
                                        }`}
                                    ></i>
                                </button>
                            </div>
                        </div>

                        <div className="form-actions">
                            <button
                                type="submit"
                                className="btn btn-primary btn-block"
                            >
                                Login
                                <i className="fas fa-arrow-right"></i>
                            </button>
                        </div>
                    </form>

                    <div className="registration-login">
                        <p>
                            Don&apos;t have an account?{" "}
                            <Link to="/register">Register here</Link>
                        </p>
                    </div>

                </div>
            </div>
        </main>
    );
}

export default Login;