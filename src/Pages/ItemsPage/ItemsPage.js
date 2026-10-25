import Styles from './ItemsPage.module.css'
import rollbackIcon from '../Assets/rollback-icon.svg'
function ItemsPage() {
    return (
        <div id={Styles.pageWrapper}>
            <div id={Styles.items}>
                {/* TITLE */}
                <div className={Styles.title}>الاصناف</div>
                {/* SEARCH */}
                <div id={Styles.searchBar}>
                    <input type='text' id={Styles.searchInput} placeholder='ابحث ...' />

                    <select id='searchBy'>
                        <option>الاسم</option>
                        <option>الكود</option>
                    </select>

                    <select id='filter'>
                        <option value={'ALL'}>الكل</option>
                        <option value={'TAB'}>اقراص</option>
                        <option value={'SYRUP'}>شراب</option>
                        <option value={'CREAM'}>كريم</option>
                        <option value={'VIAL'}>حقن</option>
                        <option value={'SUPP'}>لبوس</option>
                    </select>
                </div>
                {/* ITEMS TABLE */}
                <div id={Styles.tableWrapper}>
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
                            <tr className={Styles.selected}>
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

            <div id={Styles.itemInfo}>
                <div className={Styles.title}>بيانات الصنف</div>

                <div id={Styles.itemInfoForm}>

                    <div className={Styles.inputField}>
                        <label htmlFor='arName'>الاسم بالعربي</label>
                        <input type='text' />
                    </div>

                    <div className={Styles.inputField}>
                        <label htmlFor='enName'>الاسم بالانجليزي</label>
                        <input type='text' style={{ direction: 'ltr' }} />
                    </div>

                    <div className={Styles.inputField}>
                        <label htmlFor='barcode'>الباركود</label>
                        <input type='text' />
                    </div>

                    <div className={Styles.inputField}>
                        <label htmlFor='category'>النوع</label>
                        <select >
                            <option value={'TAB'}>اقراص</option>
                            <option value={'SYRUP'}>شراب</option>
                            <option value={'CREAM'}>كريم</option>
                            <option value={'VIAL'}>حقن</option>
                            <option value={'SUPP'}>لبوس</option>
                        </select>
                    </div>

                    <div className={Styles.inputField}>
                        <label htmlFor='quantity'>الكمية</label>
                        <input type='number' min={0} />
                    </div>

                    <div id={Styles.actionsBtn}>
                        <button id={Styles.rollbackBtn}><img src={rollbackIcon} /></button>
                        <button id={Styles.saveBtn}>حفظ</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ItemsPage