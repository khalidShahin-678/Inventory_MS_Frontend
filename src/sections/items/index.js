import Navbar from '../../Component/Navbar/Navbar'
import { useState } from 'react';
import ItemsPage from './pages/ItemsPage'
import CreateItemPage from './pages/CreateItemPage'

function Items() {

    const tabs = [
        {
            pageName: 'items',
            title: 'الاصناف'
        },
        {
            pageName: 'createItem',
            title: 'انشاء صنف'
        }
    ];

    const [activeTab, setActiveTab] = useState('items');

    return (
        <>
            <Navbar tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab}></Navbar>

            <div className='app-page'>
                {activeTab === 'items' && <ItemsPage></ItemsPage>}
                {activeTab === 'createItem' && <CreateItemPage></CreateItemPage>}
            </div>

        </>
    );

}

export default Items