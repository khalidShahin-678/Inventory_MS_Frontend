import { useState } from "react";
import AddPage from "./AddPage";


function Add() {

    const [activeTab, setActiveTab] = useState('addPage');

    const tabs = [
        { tabName: "addPage", title: "اضافة اصناف" },

    ];

    return (
        <div className="app-page">

            <div className="app-tabs">
                {tabs.map((tab) => {
                    const isActive = tab.tabName === activeTab;
                    return (
                        <p className={isActive ? "app-tabs__tab app-tabs__tab--active" : "app-tabs__tab"} onClick={() => setActiveTab(tab.tabName)}>{tab.title}</p>
                    )
                })}
            </div>

            {activeTab === 'addPage' && <AddPage></AddPage>}

        </div >


    )
}

export default Add