import React, { useState, useContext } from 'react';
import { Plus, CheckCircle, Clock, MapPin, Search, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import FadeIn from '../components/ui/FadeIn';
import { AppContext } from '../context/AppContext';
import './DonorDashboard.css';

const DonorDashboard = () => {
    const { user, donations, addDonation } = useContext(AppContext);
    const donorDonations = donations.filter(d => d.donorId === (user?.id || 'donor_guest'));

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [step, setStep] = useState(1); // 1: Checklist, 2: Form
    const [checklist, setChecklist] = useState({
        fresh: false,
        packed: false,
        hygienic: false,
        notExpired: false
    });

    const [formData, setFormData] = useState({
        title: '',
        type: '',
        quantity: '',
        expiryHours: '',
        location: 'Nagole, Hyderabad', // Default Location mentioned in the prompt
        instructions: ''
    });

    const activeDonationsCount = donorDonations.filter(d => ['Available', 'Requested', 'Accepted'].includes(d.status)).length;
    const totalMealsDonated = donorDonations.filter(d => d.status === 'Delivered').reduce((sum, d) => sum + parseInt(d.quantity || 0), 0) || 450; // Keep mock base of 450 for demo visual

    const allChecked = Object.values(checklist).every(Boolean);

    const handleCheckboxChange = (e) => {
        setChecklist({ ...checklist, [e.target.name]: e.target.checked });
    };

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePostDonation = async (e) => {
        e.preventDefault();

        await addDonation({
            title: formData.title,
            type: formData.type,
            quantity: parseInt(formData.quantity, 10),
            expiryDate: new Date(Date.now() + parseInt(formData.expiryHours, 10) * 60 * 60 * 1000).toISOString(),
            location: formData.location,
            instructions: formData.instructions
        });

        setIsModalOpen(false);
        setStep(1);
        setChecklist({ fresh: false, packed: false, hygienic: false, notExpired: false });
        setFormData({ title: '', type: '', quantity: '', expiryHours: '', location: 'Nagole, Hyderabad', instructions: '' });
        alert("Donation posted successfully! It will now appear to nearby NGOs.");
    };

    const formatTimeAgo = (dateString) => {
        const diff = Math.floor((Date.now() - new Date(dateString).getTime()) / 60000);
        if (diff < 60) return `${diff} mins ago`;
        if (diff < 1440) return `${Math.floor(diff / 60)} hours ago`;
        return 'Yesterday';
    };

    const formatExpiry = (dateString) => {
        const diff = Math.floor((new Date(dateString).getTime() - Date.now()) / 3600000);
        if (diff < 0) return 'Expired';
        return `${diff} hours`;
    };

    return (
        <div className="dashboard page-fade-enter-active">
            <div className="container dashboard-container">

                {/* Header Section */}
                <div className="dashboard-header">
                    <div>
                        <h1 className="dashboard-title">Welcome back, {user?.organization || user?.name || 'The Grand Cafe'}</h1>
                        <p className="text-secondary">Track your donations and impact.</p>
                    </div>
                    <Button size="lg" icon={Plus} onClick={() => setIsModalOpen(true)}>
                        Post Donation
                    </Button>
                </div>

                {/* Dashboard Stats */}
                <div className="dash-stats-grid">
                    <Card className="dash-stat">
                        <CardBody>
                            <div className="dash-stat-value text-primary">{totalMealsDonated}</div>
                            <div className="dash-stat-label">Total Meals Donated</div>
                        </CardBody>
                    </Card>
                    <Card className="dash-stat">
                        <CardBody>
                            <div className="dash-stat-value text-secondary">{Math.floor(totalMealsDonated * 0.25)} kg</div>
                            <div className="dash-stat-label">Food Saved</div>
                        </CardBody>
                    </Card>
                    <Card className="dash-stat">
                        <CardBody>
                            <div className="dash-stat-value">{activeDonationsCount}</div>
                            <div className="dash-stat-label">Active Donations</div>
                        </CardBody>
                    </Card>
                </div>

                {/* Active Donations */}
                <FadeIn delay={0.2} className="dashboard-content">
                    <div className="content-header">
                        <h2>Recent Donations</h2>
                        <div className="search-bar">
                            <Search size={18} className="search-icon" />
                            <input type="text" placeholder="Search donations..." />
                        </div>
                    </div>

                    <div className="donations-list">
                        {donorDonations.length > 0 ? donorDonations.map((donation) => (
                            <Card key={donation.id} hoverable className="donation-card">
                                <CardBody className="donation-card-body">
                                    <div className="donation-info">
                                        <h3>{donation.title}</h3>
                                        <div className="donation-meta">
                                            <span className="meta-tag"><Clock size={16} /> {donation.quantity} Meals</span>
                                            <span className="meta-tag"><MapPin size={16} /> {donation.location}</span>
                                            {donation.expiryDate && <span className="meta-tag text-danger"><AlertCircle size={16} /> Expires in: {formatExpiry(donation.expiryDate)}</span>}
                                        </div>
                                    </div>
                                    <div className="donation-status">
                                        <span className={`status-badge status-${donation.status.toLowerCase()}`}>
                                            {donation.status}
                                        </span>
                                        <div className="status-meta">{formatTimeAgo(donation.createdAt)}</div>
                                        {donation.requestedBy && <div className="status-ngo">via {donation.requestedBy}</div>}
                                    </div>
                                </CardBody>
                            </Card>
                        )) : (
                            <div className="text-center text-secondary py-8 border rounded-md">
                                No recent donations found. Post a donation to get started!
                            </div>
                        )}
                    </div>
                </FadeIn>
            </div>

            {/* Donation Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setStep(1); }}
                title={step === 1 ? "Food Safety Checklist" : "Post Donation"}
            >
                {step === 1 ? (
                    <div className="checklist-container">
                        <p className="checklist-desc">Before posting, please confirm the following to ensure safe food distribution:</p>

                        <div className="checklist-items">
                            <label className="check-item">
                                <input type="checkbox" name="fresh" checked={checklist.fresh} onChange={handleCheckboxChange} />
                                <span className="check-text">Food is freshly prepared or handled safely</span>
                            </label>
                            <label className="check-item">
                                <input type="checkbox" name="packed" checked={checklist.packed} onChange={handleCheckboxChange} />
                                <span className="check-text">Food is properly packed in food-grade containers</span>
                            </label>
                            <label className="check-item">
                                <input type="checkbox" name="hygienic" checked={checklist.hygienic} onChange={handleCheckboxChange} />
                                <span className="check-text">Food is stored hygienically and at the right temperature</span>
                            </label>
                            <label className="check-item">
                                <input type="checkbox" name="notExpired" checked={checklist.notExpired} onChange={handleCheckboxChange} />
                                <span className="check-text">Food is strictly not expired or spoiled</span>
                            </label>
                        </div>

                        <div className="modal-actions">
                            <Button fullWidth onClick={() => setStep(2)} disabled={!allChecked} size="lg">
                                Continue to Details
                            </Button>
                        </div>
                    </div>
                ) : (
                    <form className="donation-form" onSubmit={handlePostDonation}>
                        <div className="form-row">
                            <div className="form-group flex-2">
                                <label>Food Name</label>
                                <input type="text" name="title" value={formData.title} onChange={handleFormChange} className="standard-input" placeholder="e.g. Mixed Curry & Rice" required />
                            </div>
                            <div className="form-group flex-1">
                                <label>Food Type</label>
                                <select name="type" value={formData.type} onChange={handleFormChange} className="standard-input" required>
                                    <option value="">Select...</option>
                                    <option value="veg">Vegetarian</option>
                                    <option value="non-veg">Non-Vegetarian</option>
                                    <option value="vegan">Vegan</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group flex-1">
                                <label>Quantity (Meals)</label>
                                <input type="number" name="quantity" value={formData.quantity} onChange={handleFormChange} className="standard-input" placeholder="e.g. 50" required min="1" />
                            </div>
                            <div className="form-group flex-1">
                                <label>Expires In (Hours)</label>
                                <input type="number" name="expiryHours" value={formData.expiryHours} onChange={handleFormChange} className="standard-input" placeholder="e.g. 4" required min="1" max="48" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Pickup Location</label>
                            <input type="text" name="location" value={formData.location} onChange={handleFormChange} className="standard-input" placeholder="e.g. 123 Main St, Central District" required />
                            <small className="text-secondary mt-1 block">This location will be converted to map coordinates dynamically.</small>
                        </div>

                        <div className="form-group">
                            <label>Special Instructions (Optional)</label>
                            <textarea name="instructions" value={formData.instructions} onChange={handleFormChange} className="standard-input" rows="3" placeholder="e.g. Come to the back door, bring big containers..."></textarea>
                        </div>

                        <div className="form-group">
                            <label>Food Image (Optional)</label>
                            <div className="image-upload-area">
                                <Plus size={24} className="text-tertiary" />
                                <span>Click to upload image</span>
                            </div>
                        </div>

                        <div className="modal-actions">
                            <Button type="button" variant="outline" onClick={() => setStep(1)}>Back</Button>
                            <Button type="submit" variant="primary">Post Donation</Button>
                        </div>
                    </form>
                )}
            </Modal>
        </div>
    );
};

export default DonorDashboard;
