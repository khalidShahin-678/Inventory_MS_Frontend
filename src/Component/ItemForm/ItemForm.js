import React from 'react'

function ItemForm({ mainFunction, formAttributes, setFormAttributes, loading, setLoading, formTitle, children, editLock, selectedItem, setSelectedItem, setEditLock }) {

    return (
        <form action={(event) => mainFunction(
            formAttributes,
            setLoading,
            setFormAttributes,
            selectedItem,
            setEditLock
        )}>

            <div className='form-title'>{formTitle}</div>

            <div className={editLock === false ? 'form-input-fields locked' : 'form-input-fields'}>
                {/* Arabic Name */}
                <label htmlFor='arName'>الاسم بالعربي</label>
                <input className='app-control' type='text' name='arName' id='arName' value={formAttributes.arName} onChange={(e) => setFormAttributes.setArName(e.target.value)} required />
                {/* English Name */}
                <label htmlFor='enName'>الاسم بالانجليزي</label>
                <input className='app-control' type='text' name='enName' id='enName' value={formAttributes.enName} onChange={(e) => setFormAttributes.setEnName(e.target.value)} required />
                {/* Barcode */}
                <label htmlFor='barcode'>الباركود</label>
                <input className='app-control' type='text' name='barcode' id='barcode' value={formAttributes.barcode} onChange={(e) => { setFormAttributes.setBarcode(e.target.value) }} />
                {/* Category */}
                <label htmlFor='category'>النوع</label>
                <select id='category' name='category' className="app-control" value={formAttributes.category} onChange={(e) => { setFormAttributes.setCategory(e.target.value) }}>
                    <option value={'GENERAL'}>عام</option>
                    <option value={'TAB'}>اقراص</option>
                    <option value={'SYRUP'}>شراب</option>
                    <option value={'CREAM'}>كريم</option>
                    <option value={'VIAL'}>حقن</option>
                    <option value={'SUPP'}>لبوس</option>
                </select>

                {/* Quantity */}
                <label htmlFor='quantity'>الكمية </label>
                <input className='app-control' type='number' name='quantity' id='quantity' value={formAttributes.quantity} onChange={(e) => setFormAttributes.setQuantity(e.target.value)} max={1000} min={0} />

                <div className='buttons'>
                    {children}
                    <button type='submit' className='app-button app-button--primary' disabled={loading} id='submit' >حفظ</button>
                    {/* Roll back button */}
                </div>
            </div>

        </form >
    )
}

export default ItemForm