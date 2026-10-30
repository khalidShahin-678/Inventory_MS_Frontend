import { useState } from "react"
import { Sidebar } from "./Component"
// Styles
import Styles from './Styles/App.module.css';
import './Styles/Global.css';

// Pages
import Items from "./Pages/Items/Items";
import Withdraw from "./Pages/Withdraw/Withdraw";
import Add from "./Pages/Add/Add";

const App = () => {
    const [activeTab, setActiveTab] = useState('itemsPage');

    return (
        <div id={Styles.content}>
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab}></Sidebar>

            {activeTab === 'itemsPage' && <Items></Items>}
            {activeTab === 'withdrawPage' && <Withdraw></Withdraw>}
            {activeTab === 'addPage' && <Add></Add>}
        </div>



    )
}


export default App