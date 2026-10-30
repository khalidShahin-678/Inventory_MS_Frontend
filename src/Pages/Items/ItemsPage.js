// Styles
import ItemsPageStyle from './ItemsPage.module.css';

import rollbackIcon from '../Assets/rollback-icon.svg'
function ItemsPage() {
    return (
        <>
            <div className={`${ItemsPageStyle.items} app-card`}>
                {/* TITLE */}
                <div className="app-title">الاصناف</div>
                {/* SEARCH */}
                <div className={ItemsPageStyle.searchBar}>
                    <input type='text' className="app-control" placeholder='ابحث ...' />

                    <select id='filter' className="app-control">
                        <option value={'ALL'}>الكل</option>
                        <option value={'TAB'}>اقراص</option>
                        <option value={'SYRUP'}>شراب</option>
                        <option value={'CREAM'}>كريم</option>
                        <option value={'VIAL'}>حقن</option>
                        <option value={'SUPP'}>لبوس</option>
                    </select>


                    <select id='searchBy' className="app-control">
                        <option>الاسم</option>
                        <option>الكود</option>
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
                            <tr className="selected">
                                <td>1000</td>
                                <td>congestal tabs</td>
                                <td>34</td>
                                <td>اقراص</td>
                                <td>تعديل</td>
                            </tr>
                            <tr>
                                <td>1000</td>
                                <td>congestal tabs</td>
                                <td>34</td>
                                <td>اقراص</td>
                                <td>تعديل</td>
                            </tr>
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