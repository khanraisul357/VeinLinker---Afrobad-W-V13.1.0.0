import { useState } from "react";

function Form1({ formData, updateField, onNext }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="form-step active">

            <div className="form-group">
                <label htmlFor="full_name">
                    Full Name *
                </label>

                <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    className="form-control"
                    placeholder="Enter your full name"
                    value={formData.full_name}
                    onChange={(event) =>
                        updateField("full_name", event.target.value)
                    }
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">
                    Email Address *
                </label>

                <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(event) =>
                        updateField("email", event.target.value)
                    }
                />
            </div>

            <div className="form-group">
                <label htmlFor="phone">
                    Phone Number *
                </label>

                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-control"
                    placeholder="+880-1XX-XXXX-XXX"
                    value={formData.phone}
                    onChange={(event) =>
                        updateField("phone", event.target.value)
                    }
                />
            </div>

            <div className="form-row">

                <div className="form-group">
                    <label htmlFor="password">
                        Password *
                    </label>

                    <div className="password-input-wrapper">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            className="form-control"
                            placeholder="Create a strong password"
                            value={formData.password}
                            onChange={(event) =>
                                updateField("password", event.target.value)
                            }
                        />

                        <button
                            type="button"
                            className="password-toggle-btn"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                        </button>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="confirm_password">
                        Confirm Password *
                    </label>

                    <div className="password-input-wrapper">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            id="confirm_password"
                            name="confirm_password"
                            className="form-control"
                            placeholder="Re-enter password"
                            value={formData.confirm_password}
                            onChange={(event) =>
                                updateField(
                                    "confirm_password",
                                    event.target.value
                                )
                            }
                        />

                        <button
                            type="button"
                            className="password-toggle-btn"
                            onClick={() =>
                                setShowConfirmPassword((prev) => !prev)
                            }
                            aria-label={
                                showConfirmPassword
                                    ? "Hide confirm password"
                                    : "Show confirm password"
                            }
                        >
                            <i
                                className={`fas ${
                                    showConfirmPassword ? "fa-eye-slash" : "fa-eye"
                                }`}
                            ></i>
                        </button>
                    </div>
                </div>

            </div>

            <div className="form-actions">

                <button
                    type="button"
                    className="btn btn-primary btn-block"
                    onClick={onNext}
                >
                    Next: Health Info
                    <i className="fas fa-arrow-right"></i>
                </button>

            </div>

        </div>
    );
}

export default Form1;