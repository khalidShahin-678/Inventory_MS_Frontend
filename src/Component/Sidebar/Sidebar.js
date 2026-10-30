// Logos
import Title_Logo from '../Assests/boxes.svg'
import Items_Logo from '../Assests/box.svg'
import Withdraw_Logo from '../Assests/transaction.svg'
import Add_Logo from '../Assests/add-icon.svg'
// Component
const Sidebar = ({ activeTab, setActiveTab }) => {

    const sidebarList = [
        {
            pageName: 'itemsPage',
            imgSrc: Items_Logo,
            title: 'الاصناف'
        },
        {
            pageName: 'withdrawPage',
            imgSrc: Withdraw_Logo,
            title: 'سحب'
        },
        {
            pageName: 'addPage',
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
                    const styleClass = (item.pageName === activeTab) ? 'app-sidebar__item app-sidebar__item--active' : 'app-sidebar__item';
                    return (
                        <li className={styleClass} onClick={() => setActiveTab(item.pageName)}>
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