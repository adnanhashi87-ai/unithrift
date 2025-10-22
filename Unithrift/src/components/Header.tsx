import React from 'react';

const Header: React.FC = () => {
    return (
        <header>
            <div className="logo">
                <h1>UniSwap</h1>
            </div>
            <nav>
                <ul>
                    <li><a href="/browse.html">Browse</a></li>
                    <li><a href="/sell.html">Sell</a></li>
                    <li><a href="/donate.html">Donate</a></li>
                    <li><a href="/login.html">Login</a></li>
                    <li><a href="/register.html">Register</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;