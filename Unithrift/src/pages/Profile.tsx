import React from 'react';

const Profile: React.FC = () => {
    return (
        <div className="profile-container">
            <h1>Your Profile</h1>
            <div className="profile-details">
                <h2>Personal Information</h2>
                <p>Name: [User's Name]</p>
                <p>Email: [User's Email]</p>
                <p>University: [University Name]</p>
            </div>
            <div className="profile-actions">
                <h2>Actions</h2>
                <button>Edit Profile</button>
                <button>View Your Listings</button>
                <button>Logout</button>
            </div>
        </div>
    );
};

export default Profile;