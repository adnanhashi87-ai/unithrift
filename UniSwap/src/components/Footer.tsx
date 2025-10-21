import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} UniSwap. All rights reserved.</p>
                <div className="footer-links">
                    <a href="/about.html">About Us</a>
                    <a href="/contact.html">Contact</a>
                    <a href="/privacy.html">Privacy Policy</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;