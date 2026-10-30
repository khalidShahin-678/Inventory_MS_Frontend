import Styles from './WithdrawPage.module.css'


function WithdrawPage() {
    return (
        <>
            <div className={`${Styles.items} app-card`}>
                <div className="app-title">الاصناف</div>

                <div className={Styles.searchBar}>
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

                <div className={`${Styles.itemsTable} app-table-wrapper`}>
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>الاسم</th>
                                <th>الكمية</th>
                                <th>المطلوب</th>
                                <th>النوع</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>2</td>
                                <td>alphintern</td>
                                <td>77</td>
                                <td><input type='number' placeholder='0' min={0} /></td>
                                <td>اقراص</td>
                            </tr>

                        </tbody>
                    </table>
                </div>

            </div>

            <div className={`${Styles.withdrawn} app-card`}>
                <div className="app-title">المسحوب</div>

                <div className={Styles.stats}>
                    <p>عدد الاصناف المسحوبة :<span>8</span></p>
                    <button className={`${Styles.withdrawBtn} app-button app-button--primary`}>سحب</button>
                </div>

                <div className="app-table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>الاسم</th>
                                <th>المطلوب</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td><p>khalid mohamed abdelftah mostafa mosa ahmed</p></td>
                                <td>77</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </>
    )
}

export default WithdrawPage