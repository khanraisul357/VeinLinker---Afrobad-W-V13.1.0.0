import { useState } from "react";
import { Link } from "react-router-dom";

import Form1 from "../components/Register/Form1";
import Form2 from "../components/Register/Form2";
import Form3 from "../components/Register/Form3";

// Around line 5 in Register.jsx (before function Register)
function parseHeightToCm(rawValue) {
    const value = String(rawValue ?? "").trim();
    if (!value) return null;

    if (/^\d+(\.\d+)?$/.test(value)) {
        const cm = parseFloat(value);
        return cm > 0 ? cm : null;
    }

    const feetInchMatch = value.match(
        /^(\d+(?:\.\d+)?)\s*(?:'|ft|feet)\s*(?:(\d+(?:\.\d+)?)\s*(?:"|''|in|inch|inches)?)?$/i
    );

    if (feetInchMatch) {
        const feet = parseFloat(feetInchMatch[1]);
        const inches = feetInchMatch[2] ? parseFloat(feetInchMatch[2]) : 0;
        const totalInches = feet * 12 + inches;
        const cm = totalInches * 2.54;
        return cm > 0 ? Number(cm.toFixed(1)) : null;
    }

    return null;
}

function Register() {
    const [currentStep, setCurrentStep] = useState(1);

    const [formData, setFormData] = useState({
        // Step 1
        full_name: "",
        email: "",
        phone: "",
        password: "",
        confirm_password: "",

        // Step 2
        father_name: "",
        mother_name: "",
        dob: "",
        gender: "",
        height: "",
        weight: "",
        marital_status: "",
		religion: "",
        blood_group: "",
        rh_factor: "",

        // Step 3
        profile_photo: null,
        nid_image: null,
        address: "",
        latitude: "",
        longitude: "",
    });

    const [errors, setErrors] = useState([]);

    const updateField = (field, value) => {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));

        // Remove errors when user starts correcting a field
        if (errors.length > 0) {
            setErrors([]);
        }
    };
	
	const validatePassword = (password) => {
	    const passwordErrors = [];

	    if (!password) {
	        passwordErrors.push("Password is required.");
	        return passwordErrors;
	    }

	    if (password.length < 6) {
	        passwordErrors.push("Password must be at least 6 characters.");
	    }

	    if (!/[A-Z]/.test(password)) {
	        passwordErrors.push("Password must include at least one uppercase letter.");
	    }

	    if (!/[a-z]/.test(password)) {
	        passwordErrors.push("Password must include at least one lowercase letter.");
	    }

	    if (!/\d/.test(password)) {
	        passwordErrors.push("Password must include at least one number.");
	    }

	    if (!/[^A-Za-z0-9]/.test(password)) {
	        passwordErrors.push("Password must include at least one symbol.");
	    }

	    return passwordErrors;
	};

    const validateStep1 = () => {
        const newErrors = [];

        if (!formData.full_name.trim()) {
            newErrors.push("Full name is required.");
        }

        if (!formData.email.trim()) {
            newErrors.push("Email address is required.");
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.push("Please enter a valid email address.");
        }

        if (!formData.phone.trim()) {
            newErrors.push("Phone number is required.");
        }
		
		newErrors.push(...validatePassword(formData.password));

        if (!formData.password) {
            newErrors.push("Password is required.");
        } else if (formData.password.length < 6) {
            newErrors.push("Password must be at least 6 characters.");
        }

        if (!formData.confirm_password) {
            newErrors.push("Please confirm your password.");
        } else if (formData.password !== formData.confirm_password) {
            newErrors.push("Passwords do not match.");
        }

        return newErrors;
    };

	const validateStep2 = () => {
	    const newErrors = [];

	    if (!formData.father_name.trim()) {
	        newErrors.push("Father's name is required.");
	    }

	    if (!formData.mother_name.trim()) {
	        newErrors.push("Mother's name is required.");
	    }

	    if (!formData.dob) {
	        newErrors.push("Date of birth is required.");
	    }

	    if (!formData.gender) {
	        newErrors.push("Gender is required.");
	    }

	    const parsedHeight = parseHeightToCm(formData.height);
	    if (!String(formData.height).trim()) {
	        newErrors.push("Height is required.");
	    } else if (parsedHeight === null) {
	        newErrors.push(`Enter a valid height in cm (e.g. 170) or feet/inches (e.g. 5' 11").`);
	    }

	    if (!String(formData.weight).trim() || Number(formData.weight) <= 0) {
	        newErrors.push("Valid weight is required.");
	    }

	    if (!formData.marital_status) {
	        newErrors.push("Marital status is required.");
	    }

	    if (!formData.religion) {
	        newErrors.push("Religion is required.");
	    }

	    if (!formData.blood_group) {
	        newErrors.push("Blood group is required.");
	    }

	    if (!formData.rh_factor) {
	        newErrors.push("Rh factor is required.");
	    }

	    return newErrors;
	};

    const validateStep3 = () => {
        const newErrors = [];

        if (!formData.nid_image) {
            newErrors.push("NID image is required.");
        }

        return newErrors;
    };

    const nextStep = () => {
        let validationErrors = [];

        if (currentStep === 1) {
            validationErrors = validateStep1();
        }

        if (currentStep === 2) {
            validationErrors = validateStep2();
        }

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors([]);
        setCurrentStep((previous) => previous + 1);
    };

    const previousStep = () => {
        setErrors([]);
        setCurrentStep((previous) => previous - 1);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const validationErrors = validateStep3();

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        /*
         * BACKEND API WILL BE CONNECTED HERE LATER.
         *
         * For now we only verify that the UI works.
         *
         * Later:
         * Form 1 → POST /register/form-1
         * Form 2 → POST /register/form-2
         * Form 3 → POST /register/form-3
         * Submit → POST /registration/submit
         */

        console.log("Registration data:", formData);

        alert("Registration UI is working. Backend API will be connected next.");
    };

    return (
        <main className="registration-page">
            <div className="form-container wide">
                <div className="form-card glass-card">

                    {/* Header */}
                    <div className="form-header">
                        <h1>
                            <i className="fas fa-user-plus text-accent"></i>{" "}
                            Create Account
                        </h1>

                        <p>
                            Join the VeinLinker community and save lives
                        </p>
                    </div>

                    {/* Step Indicator */}
                    <div className="step-indicator">

                        <div
                            className={`step-dot ${
                                currentStep === 1
                                    ? "active"
                                    : currentStep > 1
                                    ? "completed"
                                    : ""
                            }`}
                        >
                            <span className="dot">
                                {currentStep > 1 ? (
                                    <i className="fas fa-check"></i>
                                ) : (
                                    "1"
                                )}
                            </span>
                            <span>Account</span>
                        </div>

                        <div
                            className={`step-dot ${
                                currentStep === 2
                                    ? "active"
                                    : currentStep > 2
                                    ? "completed"
                                    : ""
                            }`}
                        >
                            <span className="dot">
                                {currentStep > 2 ? (
                                    <i className="fas fa-check"></i>
                                ) : (
                                    "2"
                                )}
                            </span>
                            <span>Health Info</span>
                        </div>

                        <div
                            className={`step-dot ${
                                currentStep === 3 ? "active" : ""
                            }`}
                        >
                            <span className="dot">3</span>
                            <span>Uploads</span>
                        </div>

                    </div>

                    {/* Error Messages */}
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

                    {/* Registration Form */}
                    <form onSubmit={handleSubmit}>

                        {currentStep === 1 && (
                            <Form1
                                formData={formData}
                                updateField={updateField}
                                onNext={nextStep}
                            />
                        )}

                        {currentStep === 2 && (
                            <Form2
                                formData={formData}
                                updateField={updateField}
                                onNext={nextStep}
                                onBack={previousStep}
                            />
                        )}

                        {currentStep === 3 && (
                            <Form3
                                formData={formData}
                                updateField={updateField}
                                onBack={previousStep}
                                onSubmit={handleSubmit}
                            />
                        )}

                    </form>

                    {/* Login Link */}
					<div className="registration-login">
					    <p>
					        Already have an account?{" "}
					        <Link to="/login">Login here</Link>
					    </p>
					</div>

                </div>
            </div>
        </main>
    );
}

export default Register;