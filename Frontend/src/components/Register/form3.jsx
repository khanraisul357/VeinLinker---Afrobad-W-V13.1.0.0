import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Default fallback center (Dhaka, Bangladesh) if geolocation is blocked
const DEFAULT_CENTER = [23.8103, 90.4125];

function Form3({
    formData,
    updateField,
    onBack,
    onSubmit,
}) {
    const profileInputRef = useRef(null);
    const nidInputRef = useRef(null);
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markerRef = useRef(null);

    const [profilePreview, setProfilePreview] = useState(null);
    const [locating, setLocating] = useState(false);

    const placeMarkerAndSave = (lat, lng, shouldCenter = false) => {
        const roundedLat = Number(lat).toFixed(6);
        const roundedLng = Number(lng).toFixed(6);

        updateField("latitude", roundedLat);
        updateField("longitude", roundedLng);

        const map = mapInstanceRef.current;
        if (!map) return;

        const latLng = [Number(roundedLat), Number(roundedLng)];

        if (!markerRef.current) {
            markerRef.current = L.circleMarker(latLng, {
                radius: 8,
                color: "#ffffff",
                weight: 2,
                fillColor: "#dc2626",
                fillOpacity: 1,
            }).addTo(map);
        } else {
            markerRef.current.setLatLng(latLng);
        }

        if (shouldCenter) {
            map.setView(latLng, 15);
        }
    };

    const detectCurrentLocation = () => {
        if (!navigator.geolocation) {
            return;
        }

        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                placeMarkerAndSave(latitude, longitude, true);
                setLocating(false);
            },
            () => {
                setLocating(false);
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    useEffect(() => {
        if (!mapContainerRef.current || mapInstanceRef.current) {
            return;
        }

        const initialLat = formData.latitude
            ? parseFloat(formData.latitude)
            : DEFAULT_CENTER[0];
        const initialLng = formData.longitude
            ? parseFloat(formData.longitude)
            : DEFAULT_CENTER[1];
        const hasSavedCoords = Boolean(formData.latitude && formData.longitude);

        const map = L.map(mapContainerRef.current, {
            center: [initialLat, initialLng],
            zoom: hasSavedCoords ? 15 : 12,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors",
            maxZoom: 19,
        }).addTo(map);

        if (hasSavedCoords) {
            markerRef.current = L.circleMarker([initialLat, initialLng], {
                radius: 8,
                color: "#ffffff",
                weight: 2,
                fillColor: "#dc2626",
                fillOpacity: 1,
            }).addTo(map);
        }

        map.on("click", (event) => {
            placeMarkerAndSave(event.latlng.lat, event.latlng.lng, false);
        });

        mapInstanceRef.current = map;

        // If no coordinates exist yet, try getting live GPS location once
        if (!hasSavedCoords && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    if (mapInstanceRef.current) {
                        placeMarkerAndSave(latitude, longitude, true);
                    }
                },
                () => {},
                { enableHighAccuracy: true, timeout: 8000 }
            );
        }

        return () => {
            map.remove();
            mapInstanceRef.current = null;
            markerRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleProfilePhoto = (event) => {
        const file = event.target.files[0];

        if (!file) {
            return;
        }

        updateField("profile_photo", file);

        const previewUrl = URL.createObjectURL(file);
        setProfilePreview(previewUrl);
    };

    const handleNidImage = (event) => {
        const file = event.target.files[0];

        if (!file) {
            return;
        }

        updateField("nid_image", file);
    };

    return (
        <div className="form-step active">

            {/* Profile Picture */}
            <div className="form-group">

                <label>
                    Profile Picture
                </label>

                <div className="file-upload">

                    <input
                        ref={profileInputRef}
                        type="file"
                        name="profile_photo"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleProfilePhoto}
                    />

                    {profilePreview ? (
                        <>
                            <img
                                src={profilePreview}
                                alt="Profile preview"
                                className="preview-img visible"
                            />

                            <p>
                                {formData.profile_photo?.name}
                            </p>
                        </>
                    ) : (
                        <>
                            <i className="fas fa-camera"></i>

                            <p>
                                Click to upload your photo
                            </p>
                        </>
                    )}

                </div>

            </div>

            {/* NID */}
            <div className="form-group">

                <label>
                    National ID (NID) Image *
                </label>

                <div className="file-upload">

                    <input
                        ref={nidInputRef}
                        type="file"
                        name="nid_image"
                        accept="image/jpeg,image/png,image/webp,application/pdf"
                        onChange={handleNidImage}
                    />

                    <i className="fas fa-id-card"></i>

                    <p>
                        {formData.nid_image
                            ? formData.nid_image.name
                            : "Upload NID for verification"}
                    </p>

                </div>

                <span className="form-text">
                    Your account will be verified after admin reviews your NID.
                </span>

            </div>

            {/* Address */}
            <div className="form-group">

                <label htmlFor="address">
                    Address
                </label>

                <input
                    type="text"
                    id="address"
                    name="address"
                    className="form-control"
                    placeholder="Your address"
                    value={formData.address}
                    onChange={(event) =>
                        updateField("address", event.target.value)
                    }
                />

            </div>

            {/* Map */}
            <div className="form-group">

                <div className="map-header">
                    <label>
                        Your Location (click on map)
                    </label>

                    <button
                        type="button"
                        className="btn-locate"
                        onClick={detectCurrentLocation}
                        disabled={locating}
                    >
                        <i className="fas fa-crosshairs"></i>
                        {locating ? "Locating..." : "Current Location"}
                    </button>
                </div>

                <div
                    ref={mapContainerRef}
                    className="map-picker"
                    id="regMapPicker"
                />

                <div className="location-coordinates">

                    <span>
                        Latitude:{" "}
                        {formData.latitude || "Not selected"}
                    </span>

                    <span>
                        Longitude:{" "}
                        {formData.longitude || "Not selected"}
                    </span>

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
                    type="submit"
                    className="btn btn-primary"
                    onClick={onSubmit}
                >
                    <i className="fas fa-user-plus"></i>
                    Create Account
                </button>

            </div>

        </div>
    );
}

export default Form3;