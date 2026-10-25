import { useState } from "react"
import { Sidebar } from "./Component"
import Styles from './App.module.css';
import ItemsPage from "./Pages/ItemsPage/ItemsPage";

const App = () => {
    const [activeTab, setActiveTab] = useState('itemsPage');

    return (
        <div id={Styles.content}>
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab}></Sidebar>

            {activeTab === 'itemsPage' && <ItemsPage></ItemsPage>}
        </div>
    )
}


export default App