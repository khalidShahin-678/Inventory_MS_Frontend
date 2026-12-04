import CreateItemPage from './CreateItemPage.js';
import ItemsPage from './ItemsPage.js';
import { useState } from 'react';

function Items() {
    console.log("khalid".toUpperCase())
    const [activeTab, setActiveTab] = useState('itemsPage');
    const tabs = [
        { tabName: "itemsPage", title: "الاصناف" },
        { tabName: "createItemPage", title: "اضافة صنف" }
    ];

    return (
        <div className="app-page">
            {/* Navbar */}

            <div className="app-tabs">
                {tabs.map((tab) => {
                    const isActive = tab.tabName === activeTab;
                    return (
                        <p key={tab.tabName} className={isActive ? "app-tabs__tab app-tabs__tab--active" : "app-tabs__tab"} onClick={() => setActiveTab(tab.tabName)}>{tab.title}</p>
                    )
                })}
            </div>
            {/* Page Content */}
            {activeTab === 'itemsPage' && <ItemsPage></ItemsPage>}
            {activeTab === 'createItemPage' && <CreateItemPage></CreateItemPage>}

        </div >
    )
}

export default Items