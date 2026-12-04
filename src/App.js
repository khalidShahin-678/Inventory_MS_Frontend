import { useState } from "react"
import { Sidebar } from "./Component"
// Styles
import Styles from './Styles/App.module.css';
// import './Styles/Global.css';
import './Styles/Master.css'

// Pages
import Items from "./sections/items/index";
import Withdraw from "./Pages/Withdraw/Withdraw";
import Add from "./Pages/Add/Add";

const App = () => {
    const [activeSection, setActiveSection] = useState('items');

    return (
        <div className='app-content'>
            <Sidebar activeSection={activeSection} setActiveSection={setActiveSection}></Sidebar>

            {(activeSection === 'items' && <Items></Items>) || <div className="notfound">لسه شوية</div>}
            {/* {activeSection === 'withdraw' && <Withdraw></Withdraw>}
            {activeSection === 'add' && <Add></Add>} */}

        </div>

    )
}


export default App