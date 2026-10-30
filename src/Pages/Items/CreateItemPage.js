import Styles from './CreateItemPage.module.css'
function CreateItemPage() {
    return (
        <div className={`${Styles.createItem} app-card`}>
            <div className='app-title'>اضافة صنف جديد</div>

            <div className={Styles.formWrapper}>
                <label htmlFor='arName'>الاسم بالعربي</label>
                <input className='app-control' type='text' name='arName' id='arName' />
                <label htmlFor='enName'>الاسم بالانجليزي</label>
                <input className='app-control' type='text' name='enName' id='enName' />
                <label htmlFor='barcode'>الباركود</label>
                <input className='app-control' type='text' name='barcode' id='barcode' />

                <label htmlFor='category'>النوع</label>
                <select id='category' name='category' className="app-control">
                    <option value={'TAB'}>اقراص</option>
                    <option value={'SYRUP'}>شراب</option>
                    <option value={'CREAM'}>كريم</option>
                    <option value={'VIAL'}>حقن</option>
                    <option value={'SUPP'}>لبوس</option>
                </select>

                <label htmlFor='initQ'>الكمية الابتدائية</label>
                <input className='app-control' type='number' name='initQ' id='initQ' />

                <button className='app-button app-button--primary'>حفظ</button>
            </div>
        </div>
    )
}

export default CreateItemPage