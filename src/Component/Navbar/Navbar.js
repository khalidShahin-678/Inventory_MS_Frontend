import React from 'react'

import './Navbar.css'
function Navbar({ tabs, activeTab, setActiveTab }) {

    return (
        <div className='app-navbar'>

            {
                tabs.map((tab) => {
                    const isActive = tab.pageName === activeTab;
                    return (
                        <p key={tab.pageName} className={isActive ? 'app-navbar-tab app-navbar-active-tab ' : 'app-navbar-tab'} onClick={() => setActiveTab(tab.pageName)}>{tab.title}</p>
                    );
                })
            }

        </div>
    )
}

export default Navbar