import Styles from './AddPage.module.css'
function AddPage() {
    return (
        <>
            <div className={`${Styles.addedItems} app-card`}>
                <div className="app-title">اضافة اصناف</div>

                <div className='app-table-wrapper'>

                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>الاسم</th>
                                <th>الكمية</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>الفنترن اقراص</td>
                                <td><input type='number' min={0} /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

            </div>
            <div className={`${Styles.findItem} app-card`}>

                <div className="app-title">بحث عن اصناف</div>

                <div className={Styles.searchBar}>
                    <input type="text" placeholder="ابحث" className="app-control" />
                </div>

                <div className="app-table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>الاسم</th>
                                <th>-</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Bi-alcofan</td>
                                <td>
                                    <button className="app-button app-button--primary">+</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

            </div>
        </>
    )
}

export default AddPage