// Logos
import Title_Logo from '../Assests/boxes.svg'
import Items_Logo from '../Assests/box.svg'
import Withdraw_Logo from '../Assests/transaction.svg'
import Add_Logo from '../Assests/add-icon.svg'

import './Sidebar.css'
const Sidebar = ({ activeSection, setActiveSection }) => {

    const sidebarList = [
        {
            pageName: 'items',
            imgSrc: Items_Logo,
            title: 'الاصناف'
        },
        {
            pageName: 'withdraw',
            imgSrc: Withdraw_Logo,
            title: 'سحب'
        },
        {
            pageName: 'add',
            imgSrc: Add_Logo,
            title: 'اضافة'
        }
    ]
    // 
    return (
        <div className="app-sidebar">

            <div className="app-sidebar__title">
                <img src={Title_Logo} />
                <p>المخزن</p>
            </div>

            <ul className="app-sidebar__list">
                {sidebarList.map((item) => {
                    const styleClass = (item.pageName === activeSection) ? 'app-sidebar__item app-sidebar__item--active' : 'app-sidebar__item';
                    return (
                        <li key={item.title} className={styleClass} onClick={() => setActiveSection(item.pageName)}>
                            <img src={item.imgSrc} />
                            <p>{item.title}</p>
                        </li>
                    );
                })}


            </ul>
        </div>
    )
}



export default Sidebar;