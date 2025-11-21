import React, { useState } from 'react';
import Shopping from './shopping';
import QuizApp from './RuperezValmeraBanicoQuizApp';
import Fruit from './MyList';
import Banico from './Banico';
import './IntegratedApp.css';

export default function IntegratedApp() {
    const [currentView, setCurrentView] = useState('shopping');

    const renderContent = () => {
        switch (currentView) {
            case 'shopping':
                return <Shopping />;
            case 'quiz':
                return <QuizApp />;
            case 'mylist':
                return <Fruit />;
            case 'banico':
                return <Banico />;
            default:
                return <Shopping />;
        }
    };

    return (
        <div className="integrated-app">
            <nav className="navbar">
                <button
                    className={`nav-button ${currentView === 'shopping' ? 'active' : ''}`}
                    onClick={() => setCurrentView('shopping')}
                >
                    Shopping
                </button>
                <button
                    className={`nav-button ${currentView === 'quiz' ? 'active' : ''}`}
                    onClick={() => setCurrentView('quiz')}
                >
                    Quiz App
                </button>
                <button
                    className={`nav-button ${currentView === 'mylist' ? 'active' : ''}`}
                    onClick={() => setCurrentView('mylist')}
                >
                    My List
                </button>
                <button
                    className={`nav-button ${currentView === 'banico' ? 'active' : ''}`}
                    onClick={() => setCurrentView('banico')}
                >
                    Banico
                </button>
            </nav>

            <main className="content-area">
                {renderContent()}
            </main>
        </div>
    );
}
