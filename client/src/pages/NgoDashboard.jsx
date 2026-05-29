import React, { useState, useContext } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { AlertTriangle, Clock, MapPin, Search, ChevronRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import FadeIn from '../components/ui/FadeIn';
import { AppContext } from '../context/AppContext';
import './NgoDashboard.css';

// Fix typical Leaflet icon issue
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

const NgoDashboard = () => {
    const { donations, requestDonation } = useContext(AppContext);
    const availableDonations = donations.filter(d => d.status === 'Available');

    const [selectedDonation, setSelectedDonation] = useState(null);
    const [requestNotes, setRequestNotes] = useState('');

    const handleRequest = (e) => {
        e.preventDefault();
        requestDonation(selectedDonation.id, requestNotes);
        alert(`Successfully requested food from ${selectedDonation.donorName}. The donor will be notified.`);
        setSelectedDonation(null);
        setRequestNotes('');
    };

    const formatExpiry = (dateString) => {
        const diff = Math.floor((new Date(dateString).getTime() - Date.now()) / 3600000);
        if (diff < 0) return 'Expired';
        return `Expiring in ${diff} hours`;
    };

    // Calculate center based on available donations or default to Nagole
    const mapCenter = availableDonations.length > 0 && availableDonations[0].coordinates
        ? availableDonations[0].coordinates
        : [17.3800, 78.5550]; // Default: Nagole, Hyderabad

    return (
        <div className="ngo-dashboard page-fade-enter-active">
            {/* Urgent Alerts Section */}
            {availableDonations.length > 0 && (
                <div className="urgent-alerts bg-danger-light">
                    <div className="container">
                        <div className="alert-content text-danger">
                            <AlertTriangle size={20} />
                            <span><strong>Smart Alert:</strong> {availableDonations[0].quantity} Meals {formatExpiry(availableDonations[0].expiryDate).toLowerCase()} at {availableDonations[0].donorName}. <button className="alert-link" onClick={() => setSelectedDonation(availableDonations[0])}>View Details</button></span>
                        </div>
                    </div>
                </div>
            )}

            <div className="container ngo-container">
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Find Surplus Food</h1>
                        <p className="text-secondary">Discover and request available food donations in your area.</p>
                    </div>
                    <div className="search-bar">
                        <Search size={18} className="search-icon" />
                        <input type="text" placeholder="Search by food, location..." />
                    </div>
                </div>

                <div className="ngo-grid">
                    {/* List View */}
                    <FadeIn className="donations-scroll-list">
                        <h2 className="list-title">Nearby Donations ({availableDonations.length})</h2>
                        <div className="donations-list">
                            {availableDonations.length > 0 ? availableDonations.map((donation) => (
                                <Card
                                    key={donation.id}
                                    hoverable
                                    className={`donation-card`}
                                    onClick={() => setSelectedDonation(donation)}
                                >
                                    <CardBody className="ngo-card-body">
                                        <div className="ngo-card-header">
                                            <h3>{donation.title}</h3>
                                        </div>
                                        <div className="ngo-card-donor">{donation.donorName}</div>

                                        <div className="donation-meta mt-3">
                                            <span className="meta-tag"><Clock size={16} /> {donation.quantity} Meals</span>
                                            <span className="meta-tag" title={donation.location}><MapPin size={16} /> {donation.location.split(',')[0]}</span>
                                            <span className={`meta-tag text-danger font-semibold`}><AlertTriangle size={16} /> {formatExpiry(donation.expiryDate)}</span>
                                        </div>

                                        <button className="view-details-arrow">
                                            <ChevronRight size={20} />
                                        </button>
                                    </CardBody>
                                </Card>
                            )) : (
                                <div className="text-center text-secondary py-8 border rounded-md">
                                    No food donations available right now. Check back later!
                                </div>
                            )}
                        </div>
                    </FadeIn>

                    {/* Map View */}
                    <FadeIn delay={0.2} className="map-view-container">
                        <Card className="map-card">
                            <div className="map-wrapper">
                                <MapContainer center={mapCenter} zoom={12} scrollWheelZoom={true}>
                                    <TileLayer
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    />
                                    {availableDonations.map(donation => (
                                        donation.coordinates && (
                                            <Marker
                                                key={donation.id}
                                                position={donation.coordinates}
                                                eventHandlers={{
                                                    click: () => { setSelectedDonation(donation) },
                                                }}
                                            >
                                                <Popup>
                                                    <strong>{donation.title}</strong><br />
                                                    {donation.quantity} Meals at {donation.donorName}
                                                </Popup>
                                            </Marker>
                                        )
                                    ))}
                                </MapContainer>
                            </div>
                        </Card>
                        <p className="map-legend text-center mt-3 text-secondary text-sm">
                            Map showing real-time exact locations of available surplus food. Default center: Nagole, Hyderabad.
                        </p>
                    </FadeIn>
                </div>
            </div>

            {/* Request Modal */}
            <Modal isOpen={!!selectedDonation} onClose={() => setSelectedDonation(null)} title="Request Food Donation">
                {selectedDonation && (
                    <div className="request-modal-content">
                        <div className="request-summary">
                            <h3 className="mb-2">{selectedDonation.title}</h3>
                            <p className="text-secondary mb-4">from <strong>{selectedDonation.donorName}</strong></p>

                            <div className="request-details-grid mb-6">
                                <div className="detail-item">
                                    <span className="detail-label">Quantity</span>
                                    <span className="detail-value">{selectedDonation.quantity} Meals</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Location</span>
                                    <span className="detail-value text-sm">{selectedDonation.location}</span>
                                </div>
                                <div className="detail-item text-danger">
                                    <span className="detail-label">Status</span>
                                    <span className="detail-value font-semibold">{formatExpiry(selectedDonation.expiryDate)}</span>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleRequest} className="request-form">
                            <div className="form-group mb-6">
                                <label>Additional Notes / Pickup Time</label>
                                <textarea
                                    className="standard-input"
                                    rows="3"
                                    placeholder="e.g. We will arrive in 30 minutes to pick it up."
                                    value={requestNotes}
                                    onChange={(e) => setRequestNotes(e.target.value)}
                                ></textarea>
                            </div>

                            <div className="modal-actions">
                                <Button type="button" variant="outline" onClick={() => setSelectedDonation(null)}>Cancel</Button>
                                <Button type="submit" variant="primary">Confirm Request</Button>
                            </div>
                        </form>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default NgoDashboard;
