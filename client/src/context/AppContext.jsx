import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // 1. User State
    const [user, setUser] = useState(null); // { id, name, role: 'donor' | 'ngo' | 'volunteer', organization? }

    // 2. Donations State
    const [donations, setDonations] = useState([
        {
            id: 'd1',
            title: 'Mixed Veg Curry & Rice',
            type: 'veg',
            quantity: 50,
            expiryDate: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
            location: 'The Grand Cafe, Nagole, Hyderabad',
            coordinates: [17.3800, 78.5550], // Nagole
            instructions: 'Come to the back door.',
            donorId: 'donor1',
            donorName: 'The Grand Cafe',
            status: 'Available', // Available, Requested, Accepted, Delivered
            createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString() // 10 mins ago
        },
        {
            id: 'd2',
            title: 'Fresh Baked Bread & Pastries',
            type: 'veg',
            quantity: 30,
            expiryDate: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
            location: 'Sunrise Bakery, Secunderabad',
            coordinates: [17.4399, 78.4983],
            instructions: '',
            donorId: 'donor2',
            donorName: 'Sunrise Bakery',
            status: 'Available',
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
        }
    ]);

    // 3. Deliveries/Tasks State
    const [deliveries, setDeliveries] = useState([
        {
            id: 'del1',
            donationId: 'd3',
            items: '120 Meals (Buffet)',
            pickup: 'Royal Caterers, Banjara Hills',
            dropoff: 'Community Kitchen, Jubliee Hills',
            distance: '1.8 km',
            status: 'Available', // Available, Active, Completed
            stage: 0, // 0: Available, 1: Accepted, 2: Picking up, 3: On the way, 4: Delivered
            volunteerId: null,
            ngoName: 'Community Kitchen'
        }
    ]);

    // --- Actions ---

    const login = (userData) => {
        // Mock login
        const newUser = { id: uuidv4(), ...userData };
        setUser(newUser);
        return newUser;
    };

    const signup = (userData) => {
        const newUser = { id: uuidv4(), ...userData };
        setUser(newUser);
        return newUser;
    };

    const logout = () => {
        setUser(null);
    };

    const addDonation = async (donationData) => {
        // Geocoding the location to get coordinates
        let coordinates = [17.3800, 78.5550]; // Default: Nagole, Hyderabad
        try {
            const geocodeRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(donationData.location)}`);
            const geoData = await geocodeRes.json();
            if (geoData && geoData.length > 0) {
                coordinates = [parseFloat(geoData[0].lat), parseFloat(geoData[0].lon)];
            }
        } catch (err) {
            console.error("Geocoding failed, using default coordinates.", err);
        }

        const newDonation = {
            id: uuidv4(),
            ...donationData,
            coordinates,
            donorId: user?.id || 'donor_guest',
            donorName: user?.organization || user?.name || 'Guest Donor',
            status: 'Available',
            createdAt: new Date().toISOString()
        };

        setDonations(prev => [newDonation, ...prev]);
    };

    const requestDonation = (donationId, notes) => {
        // Update donation status
        setDonations(prev => prev.map(d =>
            d.id === donationId ? { ...d, status: 'Requested', requestedBy: user?.name } : d
        ));

        // Find the donation
        const donation = donations.find(d => d.id === donationId);

        // Create a new delivery task for volunteers
        if (donation) {
            const newDelivery = {
                id: uuidv4(),
                donationId: donation.id,
                items: `${donation.quantity} Meals (${donation.title})`,
                pickup: donation.location,
                dropoff: user?.organization || user?.name || 'NGO Location', // Mock destination
                distance: 'Calculated km', // In real app, calculate distance
                status: 'Available',
                stage: 0,
                volunteerId: null,
                ngoName: user?.organization || user?.name
            };
            setDeliveries(prev => [newDelivery, ...prev]);
        }
    };

    const acceptDelivery = (deliveryId) => {
        setDeliveries(prev => prev.map(d =>
            d.id === deliveryId ? { ...d, status: 'Active', stage: 1, volunteerId: user?.id } : d
        ));

        // Find donation related to this delivery to update its status to Accepted
        const delivery = deliveries.find(d => d.id === deliveryId);
        if (delivery) {
            setDonations(prev => prev.map(don =>
                don.id === delivery.donationId ? { ...don, status: 'Accepted' } : don
            ));
        }
    };

    const updateDeliveryStage = (deliveryId) => {
        setDeliveries(prev => prev.map(d => {
            if (d.id === deliveryId) {
                const updatedStage = d.stage + 1;
                let newStatus = d.status;
                if (updatedStage === 4) newStatus = 'Completed';

                // If delivered, update donation status too
                if (updatedStage === 4) {
                    setDonations(donationsPrev => donationsPrev.map(don =>
                        don.id === d.donationId ? { ...don, status: 'Delivered' } : don
                    ));
                }

                return { ...d, stage: updatedStage, status: newStatus };
            }
            return d;
        }));
    };

    return (
        <AppContext.Provider value={{
            user,
            donations,
            deliveries,
            login,
            signup,
            logout,
            addDonation,
            requestDonation,
            acceptDelivery,
            updateDeliveryStage
        }}>
            {children}
        </AppContext.Provider>
    );
};
