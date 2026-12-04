import { useState } from 'react'
import Styles from './CreateItemPage.module.css'
import { createItem } from '../../api/itemApi'
function CreateItemPage() {

    const [arName, setArName] = useState('');
    const [enName, setEnName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [barcode, setBarcode] = useState('');
    const [category, setCategory] = useState('GENERAL');

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState([]);

    const handleCreate = async (e) => {
        try {
            setLoading(true);
            // Clear Inputs
            const formData = {
                arName: arName.trim() == '' ? null : arName.trim(),
                enName: enName.trim() == '' ? null : enName.trim(),
                category: category == '' ? null : category,
                barcode: barcode.trim() == '' ? null : barcode.trim().replaceAll(' ', ''),
                quantity: Number(quantity)
            }
            // Check nulls
            if (formData.arName == null) {
                alert("ادخل الاسم بالعربي");
                return;
            }
            if (formData.enName == null) {
                alert("ادخل الاسم بالانجليزي");
                return;
            }

            // Send Data 

            const respone = await createItem(formData);

            console.log(respone);

            console.log(respone.data);


        }
        catch (error) {
            console.log(error);
            console.log(error.response?.status);
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className={`${Styles.createItem} app-card`}>
            <div className='app-title'>اضافة صنف جديد</div>
            <form action={handleCreate}>
                <div className={Styles.formWrapper}>
                    <label htmlFor='arName'>الاسم بالعربي</label>
                    <input className='app-control' type='text' name='arName' id='arName' value={arName} onChange={(e) => setArName(e.target.value)} required />
                    <label htmlFor='enName'>الاسم بالانجليزي</label>
                    <input className='app-control' type='text' name='enName' id='enName' value={enName} onChange={(e) => setEnName(e.target.value)} required />
                    <label htmlFor='barcode'>الباركود</label>
                    <input className='app-control' type='text' name='barcode' id='barcode' value={barcode} onChange={(e) => setBarcode(e.target.value)} />

                    <label htmlFor='category'>النوع</label>
                    <select id='category' name='category' className="app-control" value={category} onChange={(e) => setCategory(e.target.value)} required>
                        <option value={'TAB'}>اقراص</option>
                        <option value={'SYRUP'}>شراب</option>
                        <option value={'CREAM'}>كريم</option>
                        <option value={'VIAL'}>حقن</option>
                        <option value={'SUPP'}>لبوس</option>
                        <option value={'GENERAL'}>عام</option>
                    </select>

                    <label htmlFor='initQ'>الكمية الابتدائية</label>
                    <input className='app-control' type='number' name='initQ' id='initQ' value={quantity} onChange={(e) => setQuantity(e.target.value)} max={1000} min={0} />

                    <button className='app-button app-button--primary' disabled={loading}>حفظ</button>
                </div>
            </form>
        </div>
    )
}

export default CreateItemPage