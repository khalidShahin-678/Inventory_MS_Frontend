// Styles
import ItemsPageStyle from './ItemsPage.module.css';

import rollbackIcon from '../Assets/rollback-icon.svg'

import { getItems, getItemById, getItemByBarcode, getItemsByName } from '../../api/itemApi.js';

import { useEffect, useState } from 'react';

function ItemsPage() {
    const [items, setItems] = useState([]);
    const [searchName, setSearchName] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('TAB');
    const [searchBy, setSearchBy] = useState('name');
    const [loading, setLoading] = useState(false);



    const handleSearch = async () => {
        try {
            // Send the Request 
            let response; // there we will receive the response

            if (searchName.trim().length == 0) {
                response = await getItems();
            }
            else {
                if (searchBy == 'name') {
                    response = await getItemsByName(searchName.trim());
                }
                else if (searchBy == 'barcode') {
                    response = await getItemByBarcode(searchName.trim());
                }
            }

            // Validate the response status
            if (response.status == 200) {
                setItems(response.data);
            }
        }
        catch (error) {
            if (error.status == 404) {
                setItems([]);
            }
            else if (error.status == 500) {
                alert("خطأ داخل في السيرفر");
            }
            else {
                alert("السيرفر لا يعمل");
            }

        }



    }

    const handleKeydown = (e) => {
        if (e.key == "Enter") {
            handleSearch();
        }
    };


    return (
        <>
            <div className={`${ItemsPageStyle.items} app-card`}>
                {/* TITLE */}
                <div className="app-title">الاصناف</div>
                {/* SEARCH */}
                <div className={ItemsPageStyle.searchBar}>
                    <input type='text' className="app-control" placeholder='ابحث ...' value={searchName} onChange={(e) => setSearchName(e.target.value)} onKeyDown={(e) => handleKeydown(e)} />

                    <select id='filter' className="app-control" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} >
                        <option value={'ALL'}>الكل</option>
                        <option value={'TAB'}>اقراص</option>
                        <option value={'SYRUP'}>شراب</option>
                        <option value={'CREAM'}>كريم</option>
                        <option value={'VIAL'}>حقن</option>
                        <option value={'SUPP'}>لبوس</option>
                        <option value={'GENERAL'}>عام</option>
                    </select>


                    <select id='searchBy' className="app-control" value={searchBy} onChange={(e) => setSearchBy(e.target.value)}>
                        <option value={'name'}>الاسم</option>
                        <option value={'barcode'}>الباركود</option>
                    </select>
                </div>
                {/* ITEMS TABLE */}
                <div className="app-table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>الاسم</th>
                                <th>الكمية</th>
                                <th>النوع</th>
                                <th>-</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length > 0 &&
                                items.map((item) => {
                                    if (categoryFilter == "ALL" || item.category == categoryFilter) {
                                        return (
                                            <tr key={item.id}>
                                                <td>{item.id}</td>
                                                <td>{item.enName}</td>
                                                <td>{item.quantity}</td>
                                                <td>{item.category}</td>
                                                <td></td>
                                            </tr>
                                        );
                                    }
                                })
                            }
                        </tbody>
                    </table>
                </div>

            </div>

            <div className={`${ItemsPageStyle.itemInfo} app-card`}>
                <div className="app-title">بيانات الصنف</div>

                <div className={ItemsPageStyle.itemInfoForm}>

                    <div className="app-field">
                        <label htmlFor='arName'>الاسم بالعربي</label>
                        <input type='text' className="app-control" />
                    </div>

                    <div className="app-field">
                        <label htmlFor='enName'>الاسم بالانجليزي</label>
                        <input type='text' className="app-control" style={{ direction: 'ltr' }} />
                    </div>

                    <div className="app-field">
                        <label htmlFor='barcode'>الباركود</label>
                        <input type='text' className="app-control" />
                    </div>

                    <div className="app-field">
                        <label htmlFor='category'>النوع</label>
                        <select className="app-control">
                            <option value={'TAB'}>اقراص</option>
                            <option value={'SYRUP'}>شراب</option>
                            <option value={'CREAM'}>كريم</option>
                            <option value={'VIAL'}>حقن</option>
                            <option value={'SUPP'}>لبوس</option>
                            <option value={'GENERAL'}>عام</option>
                        </select>
                    </div>

                    <div className="app-field">
                        <label htmlFor='quantity'>الكمية</label>
                        <input type='number' min={0} className="app-control" />
                    </div>

                    <div className={ItemsPageStyle.actions}>
                        <button className="app-button app-button--warning"><img src={rollbackIcon} /></button>
                        <button className="app-button app-button--primary">حفظ</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ItemsPage