import React, { useEffect } from 'react'
import { useState } from 'react';
import './CreateItemPage.css';
import { handleCreateItem } from '../Functions'
import ItemForm from '../../../Component/ItemForm/ItemForm';
import { create } from 'axios';

function CreateItemPage() {

    const [arName, setArName] = useState('');
    const [enName, setEnName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [barcode, setBarcode] = useState('');
    const [category, setCategory] = useState('GENERAL');

    const [loading, setLoading] = useState(false);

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

    useEffect(() => {
        const regex = /^[a-zA-Z0-9]$/;
        let buffer = '';
        let bufferLock = true;

        const handleKeydown = (e) => {

            if (e.key == 'F12') {
                e.preventDefault();
                buffer = '';
                bufferLock = false;
                if (document.activeElement instanceof HTMLElement) {
                    document.activeElement.blur();
                }
            } else if (e.key == 'Enter' && !bufferLock) {
                e.preventDefault();
                setBarcode(buffer);
                bufferLock = true;
                buffer = '';
            } else if (regex.test(e.key) && !bufferLock) {
                buffer += e.key;
            }


            return () => {
                window.removeEventListener('keydown', handleKeydown);
            }
        };

        // Handle Barcode Scanner shots
        window.addEventListener('keydown', handleKeydown);

        return () => window.removeEventListener('keydown', handleKeydown);
    }, []);
    return (
        <ItemForm formAttributes={attributes} setFormAttributes={setAttributes} loading={loading} setLoading={setLoading} mainFunction={handleCreateItem} formTitle={'اضافة صنف جديد'}></ItemForm>
    )
}

export default CreateItemPage