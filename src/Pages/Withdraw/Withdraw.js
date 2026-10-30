import { useState } from "react"
import WithdrawPage from "./WithdrawPage"
import WithdrawnPage from "./WithdrawnPage";


function Withdraw() {
    const [activeTab, setActiveTab] = useState('withdrawnPage');

    const tabs = [
        { tabName: "withdrawPage", title: "سحب الاصناف" },
        { tabName: "withdrawnPage", title: "الاصناف المسحوبة" }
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

            {activeTab === 'withdrawPage' && <WithdrawPage></WithdrawPage>}
            {activeTab === 'withdrawnPage' && <WithdrawnPage></WithdrawnPage>}


        </div >
    )
}

export default Withdraw