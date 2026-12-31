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

function Form2({
    formData,
    updateField,
    onNext,
    onBack,
}) {
    const handleHeightBlur = () => {
        const convertedCm = parseHeightToCm(formData.height);
        if (convertedCm !== null) {
            updateField("height", String(convertedCm));
        }
    };

    const handleNextClick = () => {
        const convertedCm = parseHeightToCm(formData.height);
        if (convertedCm !== null) {
            updateField("height", String(convertedCm));
        }
        onNext();
    };

    return (
        <div className="form-step active">

            {/* Father + Mother */}
            <div className="form-row">

                <div className="form-group">
                    <label htmlFor="father_name">
                        Father&apos;s Name *
                    </label>

                    <input
                        type="text"
                        id="father_name"
                        name="father_name"
                        className="form-control"
                        placeholder="Father's full name"
                        value={formData.father_name}
                        onChange={(event) =>
                            updateField(
                                "father_name",
                                event.target.value
                            )
                        }
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="mother_name">
                        Mother&apos;s Name *
                    </label>

                    <input
                        type="text"
                        id="mother_name"
                        name="mother_name"
                        className="form-control"
                        placeholder="Mother's full name"
                        value={formData.mother_name}
                        onChange={(event) =>
                            updateField(
                                "mother_name",
                                event.target.value
                            )
                        }
                    />
                </div>

            </div>

            {/* DOB + Gender */}
            <div className="form-row">

                <div className="form-group">
                    <label htmlFor="dob">
                        Date of Birth *
                    </label>

                    <input
                        type="date"
                        id="dob"
                        name="dob"
                        className="form-control"
                        value={formData.dob}
                        onChange={(event) =>
                            updateField("dob", event.target.value)
                        }
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="gender">
                        Gender *
                    </label>

                    <select
                        id="gender"
                        name="gender"
                        className="form-control"
                        value={formData.gender}
                        onChange={(event) =>
                            updateField("gender", event.target.value)
                        }
                    >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>

            </div>

            {/* Height + Weight */}
            <div className="form-row">

                <div className="form-group">
                    <label htmlFor="height">
                        Height (cm or ft/in) *
                    </label>

                    <input
                        type="text"
                        id="height"
                        name="height"
                        className="form-control"
                        placeholder={`e.g. 5' 11" or 170`}
                        value={formData.height}
                        onChange={(event) =>
                            updateField("height", event.target.value)
                        }
                        onBlur={handleHeightBlur}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="weight">
                        Weight (kg) *
                    </label>

                    <input
                        type="number"
                        id="weight"
                        name="weight"
                        className="form-control"
                        placeholder="70"
                        step="0.1"
                        value={formData.weight}
                        onChange={(event) =>
                            updateField("weight", event.target.value)
                        }
                    />
                </div>

            </div>

            {/* Marital Status + Religion */}
            <div className="form-row">

                <div className="form-group">
                    <label htmlFor="marital_status">
                        Marital Status *
                    </label>

                    <select
                        id="marital_status"
                        name="marital_status"
                        className="form-control"
                        value={formData.marital_status}
                        onChange={(event) =>
                            updateField(
                                "marital_status",
                                event.target.value
                            )
                        }
                    >
                        <option value="">Select Status</option>
                        <option value="single">Single</option>
                        <option value="married">Married</option>
                        <option value="divorced">Divorced</option>
                        <option value="widowed">Widowed</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="religion">
                        Religion *
                    </label>

                    <select
                        id="religion"
                        name="religion"
                        className="form-control"
                        value={formData.religion}
                        onChange={(event) =>
                            updateField("religion", event.target.value)
                        }
                    >
                        <option value="">Select Religion</option>
                        <option value="CHRISTIANITY">Christianity</option>
                        <option value="ISLAM">Islam</option>
                        <option value="HINDUISM">Hinduism</option>
                        <option value="JUDAISM">Judaism</option>
                        <option value="BUDDHISM">Buddhism</option>
                        <option value="SIKHISM">Sikhism</option>
                        <option value="OTHER">Other</option>
                    </select>
                </div>

            </div>

            {/* Blood Group + Rh */}
            <div className="form-row">

                <div className="form-group">
                    <label htmlFor="blood_group">
                        Blood Group *
                    </label>

                    <select
                        id="blood_group"
                        name="blood_group"
                        className="form-control"
                        value={formData.blood_group}
                        onChange={(event) =>
                            updateField(
                                "blood_group",
                                event.target.value
                            )
                        }
                    >
                        <option value="">Select Group</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="AB">AB</option>
                        <option value="O">O</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="rh_factor">
                        Rh Factor *
                    </label>

                    <select
                        id="rh_factor"
                        name="rh_factor"
                        className="form-control"
                        value={formData.rh_factor}
                        onChange={(event) =>
                            updateField(
                                "rh_factor",
                                event.target.value
                            )
                        }
                    >
                        <option value="">Select Rh</option>
                        <option value="+">Positive (+)</option>
                        <option value="-">Negative (-)</option>
                    </select>
                </div>

            </div>

            {/* Buttons */}
            <div className="form-actions">

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onBack}
                >
                    <i className="fas fa-arrow-left"></i>
                    Back
                </button>

                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleNextClick}
                >
                    Next: Uploads
                    <i className="fas fa-arrow-right"></i>
                </button>

            </div>

        </div>
    );
}

export default Form2;