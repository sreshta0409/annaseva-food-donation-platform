import React, { useState, useContext, useEffect } from 'react';
import { Truck, MapPin, CheckCircle, Navigation, Package, Search } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import FadeIn from '../components/ui/FadeIn';
import { AppContext } from '../context/AppContext';
import './VolunteerDashboard.css';

const STAGES = [
    "Accept Task",
    "Pickup Started",
    "Food Collected",
    "On the Way",
    "Delivered"
];

const VolunteerDashboard = () => {
    const { user, deliveries, acceptDelivery, updateDeliveryStage } = useContext(AppContext);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskToAccept, setTaskToAccept] = useState(null);

    // Filter relevant deliveries for this view
    const availableDeliveries = deliveries.filter(d => d.status === 'Available');
    const myActiveDelivery = deliveries.find(d =>
        (d.status === 'Active' || d.status === 'Completed') &&
        d.volunteerId === user?.id
    );

    const handleAcceptTask = (e) => {
        e.preventDefault();
        acceptDelivery(taskToAccept.id);
        setIsModalOpen(false);
    };

    const advanceStage = () => {
        if (myActiveDelivery && myActiveDelivery.stage < 4) {
            updateDeliveryStage(myActiveDelivery.id);
        }
    };

    return (
        <div className="volunteer-dashboard page-fade-enter-active">
            <div className="container dashboard-container">

                <div className="dashboard-header mb-8">
                    <div>
                        <h1 className="dashboard-title">Welcome, {user?.name || 'Volunteer'}</h1>
                        <p className="text-secondary">View available tasks and track your active deliveries.</p>
                    </div>
                </div>

                <div className="volunteer-grid">

                    {/* Active Delivery Tracking */}
                    <div className="active-delivery-section">
                        <h2 className="section-title">Current Delivery</h2>
                        {myActiveDelivery && myActiveDelivery.status === 'Active' ? (
                            <FadeIn delay={0.1}>
                                <Card className="tracking-card">
                                    <div className="tracking-map-mock">
                                        <div className="tracking-pulse"></div>
                                        <div className="tracking-vehicle"><Truck size={24} /></div>
                                        <span className="live-badge">Live Tracking On</span>
                                    </div>

                                    <CardBody>
                                        <h3 className="mb-4">Delivery Progress</h3>
                                        <div className="delivery-stages">
                                            {[1, 2, 3, 4].map((step) => (
                                                <div key={step} className={`stage-step ${myActiveDelivery.stage >= step ? 'completed' : ''} ${myActiveDelivery.stage === step ? 'current' : ''}`}>
                                                    <div className="step-indicator">
                                                        {myActiveDelivery.stage > step ? <CheckCircle size={16} /> : step}
                                                    </div>
                                                    <span className="step-label">{STAGES[step]}</span>
                                                    {step < 4 && <div className="step-line"></div>}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="active-task-details mt-6 mb-6">
                                            <div className="task-locations">
                                                <div className="location-point">
                                                    <Package className="text-primary" size={20} />
                                                    <div>
                                                        <div className="text-sm text-secondary">Pickup</div>
                                                        <div className="font-semibold">{myActiveDelivery.pickup}</div>
                                                    </div>
                                                </div>
                                                <div className="location-connector"></div>
                                                <div className="location-point">
                                                    <MapPin className="text-secondary" size={20} />
                                                    <div>
                                                        <div className="text-sm text-secondary">Dropoff</div>
                                                        <div className="font-semibold">{myActiveDelivery.dropoff}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="tracking-actions">
                                            <Button fullWidth size="lg" onClick={advanceStage} disabled={myActiveDelivery.stage >= 4}>
                                                {myActiveDelivery.stage === 1 ? 'Mark Food Collected' :
                                                    myActiveDelivery.stage === 2 ? 'Start Route to NGO' :
                                                        myActiveDelivery.stage === 3 ? 'Mark as Delivered' : 'Delivery Complete'}
                                            </Button>
                                        </div>
                                    </CardBody>
                                </Card>
                            </FadeIn>
                        ) : myActiveDelivery && myActiveDelivery.status === 'Completed' ? (
                            <Card className="empty-state-card border-success">
                                <CardBody className="text-center py-12">
                                    <div className="empty-icon-wrap bg-green-100 mx-auto mb-4 text-green-600">
                                        <CheckCircle size={32} />
                                    </div>
                                    <h3 className="text-green-700">Delivery Completed!</h3>
                                    <p className="text-secondary mt-2">Amazing job spreading hope today. Accept another task to keep going.</p>
                                    <Button className="mt-4" onClick={() => window.location.reload()} variant="outline">Refresh Dashboard</Button>
                                </CardBody>
                            </Card>
                        ) : (
                            <Card className="empty-state-card">
                                <CardBody className="text-center py-12">
                                    <div className="empty-icon-wrap bg-gray-100 mx-auto mb-4">
                                        <Navigation size={32} className="text-tertiary" />
                                    </div>
                                    <h3>No Active Delivery</h3>
                                    <p className="text-secondary">Accept a task from the list below to start helping.</p>
                                </CardBody>
                            </Card>
                        )}
                    </div>

                    {/* Available Tasks */}
                    <div className="available-tasks-section">
                        <h2 className="section-title">Available Tasks</h2>
                        <div className="tasks-list">
                            {availableDeliveries.map(task => (
                                <FadeIn key={task.id} delay={0.2}>
                                    <Card hoverable className="task-card">
                                        <CardBody>
                                            <div className="task-header mb-3">
                                                <div className="task-distance badge-secondary">{task.distance} total</div>
                                                <span className="text-primary font-semibold text-sm">{task.items}</span>
                                            </div>

                                            <div className="task-route mb-4">
                                                <div className="route-stop">
                                                    <span className="route-dot pickup-dot"></span>
                                                    <span className="route-text" title={task.pickup}>{task.pickup.split(',')[0]}</span>
                                                </div>
                                                <div className="route-line-small"></div>
                                                <div className="route-stop">
                                                    <span className="route-dot dropoff-dot"></span>
                                                    <span className="route-text" title={task.dropoff}>{task.dropoff.split(',')[0]}</span>
                                                </div>
                                            </div>

                                            <Button fullWidth variant="outline" onClick={() => { setTaskToAccept(task); setIsModalOpen(true); }} disabled={!!myActiveDelivery && myActiveDelivery.status === 'Active'}>
                                                {myActiveDelivery && myActiveDelivery.status === 'Active' ? 'Finish Current Delivery First' : 'Accept Task'}
                                            </Button>
                                        </CardBody>
                                    </Card>
                                </FadeIn>
                            ))}

                            {availableDeliveries.length === 0 && (
                                <div className="text-center text-secondary py-8 border rounded-md">
                                    No new delivery tasks available right now.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Accept Task Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Confirm Delivery">
                {taskToAccept && (
                    <form onSubmit={handleAcceptTask}>
                        <p className="mb-4 text-secondary">Are you sure you want to accept this delivery? This will notify the Donor and NGO.</p>
                        <div className="bg-gray-50 p-4 rounded-md border mb-6">
                            <div className="font-semibold mb-2">{taskToAccept.items}</div>
                            <div className="text-sm text-secondary mb-1"><strong>From:</strong> {taskToAccept.pickup}</div>
                            <div className="text-sm text-secondary"><strong>To:</strong> {taskToAccept.dropoff}</div>
                        </div>

                        <div className="modal-actions">
                            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                            <Button type="submit" variant="primary">Start Delivery</Button>
                        </div>
                    </form>
                )}
            </Modal>
        </div>
    );
};

export default VolunteerDashboard;
