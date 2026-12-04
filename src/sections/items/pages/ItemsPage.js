import React, { useEffect, useState } from 'react'
import './ItemsPage.css'
import ItemForm from '../../../Component/ItemForm/ItemForm';
import { handleUpdateItem } from '../Functions';
import SearchBar from '../../../Component/SearchBar/SearchBar';

import rollbackIcon from '../../../Component/Assests/rollback-icon.svg';
import editIcon from '../../../Component/Assests/pencil-icon.svg'
function ItemsPage() {

    useEffect(() => {

    },)
    // Item Table
    const [items, setItems] = useState([]);
    const [categoryFilter, setCategoryFilter] = useState('ALL');
    const [textSearch, setTextSearch] = useState('');
    const [nameDispaly, setNameDisplay] = useState('enName')



    // Item Form 
    const [arName, setArName] = useState('');
    const [enName, setEnName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [barcode, setBarcode] = useState('');
    const [category, setCategory] = useState('GENERAL');
    const [loading, setLoading] = useState(false);

    // Edit item 
    const [selectedItem, setSelectedItem] = useState({});
    const [editLock, setEditLock] = useState(false);

    const handleEditItem = (item) => {
        console.log(item)
        setEditLock(true);
        setSelectedItem(item);

        setArName(item.arName);
        setEnName(item.enName);
        setBarcode(item.barcode);
        setCategory(item.category);
        setQuantity(item.quantity);
    }

    const rollbackFunc = (e) => {
        e.preventDefault();
        setEditLock(false);
        setArName('');
        setEnName('');
        setBarcode('');
        setCategory('');
        setQuantity('');
    }

    const attributes = {
        arName: arName,
        enName: enName,
        category: category,
        barcode: barcode,
        quantity: quantity
    }

    const setAttributes = {
        setArName: setArName,
        setEnName: setEnName,
        setBarcode: setBarcode,
        setCategory: setCategory,
        setQuantity: setQuantity
    }

    const getCategory = (cat) => {
        const categories = {
            TAB: 'اقراص',
            SYRUP: 'شراب',
            CREAM: 'كريم',
            VIAL: 'حقن',
            SUPP: 'لبوس'
        }
        return categories[cat.toUpperCase()] || cat;
    }



    return (
        <div className='items-page-wrapper'>
            <div className='items-table'>
                <div className='title'>
                    جدول الاصناف
                </div>

                <SearchBar categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter} setItems={setItems} setTextSearch={setTextSearch} nameDispaly={nameDispaly} setNameDisplay={setNameDisplay} textSearch={textSearch} ></SearchBar>

                <div className='items-table-wrapper'>
                    <table className={editLock === false ? '' : 'locked'}>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>الاسم</th>
                                <th>الكمية</th>
                                <th>النوع</th>
                                <th>تعديل</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length == 0 && <tr><td colSpan={5}>لا يوجد اصناف</td></tr>}
                            {items.length > 0 && items.map((item) => {
                                if (categoryFilter === 'ALL' || categoryFilter === item.category) {
                                    const name = nameDispaly == 'arName' ? item.arName : item.enName;
                                    return (
                                        <tr key={item.id}>
                                            <td>{item.id}</td>
                                            <td style={{ fontSize: "16px", fontWeight: "600" }}>{name}</td>
                                            <td>{item.quantity}</td>
                                            <td>{getCategory(item.category)}</td>
                                            <td><button className='app-button app-button--warning edit-button' onClick={() => handleEditItem(item)}><img src={editIcon} /></button></td>
                                        </tr>
                                    );
                                }
                            })}

                        </tbody>
                    </table>
                </div>

            </div>



            <div className='item-info'>
                <ItemForm formAttributes={attributes} setFormAttributes={setAttributes} mainFunction={handleUpdateItem} formTitle={'تعديل بيانات الصنف'} loading={loading} setLoading={setLoading} setEditLock={setEditLock} editLock={editLock} selectedItem={selectedItem} setSelectedItem={setSelectedItem}>
                    <button type='button' className='app-button--warning app-button' id='rollback' onClick={(e) => rollbackFunc(e)}><img src={rollbackIcon} /></button>
                </ItemForm>
            </div>
        </div>
    )
}

export default ItemsPage