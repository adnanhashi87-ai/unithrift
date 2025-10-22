import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Marketplace from '../components/Marketplace';

const Home: React.FC = () => {
    return (
        <div>
            <Header />
            <main>
                <h1>Welcome to UniSwap</h1>
                <p>Your peer-to-peer marketplace for students at the University of Sheffield and Sheffield Hallam.</p>
                <Marketplace />
            </main>
            <Footer />
        </div>
    );
};

export default Home;