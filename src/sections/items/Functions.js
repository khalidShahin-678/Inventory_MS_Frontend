import axios, { AxiosError } from 'axios';
import { createNewItem, getItems, getItemsByName, updateItem } from '../../api/itemApi'
import { adjust } from '../../api/transactionApi';
export const handleCreateItem = async (formData, setLoading, inputSetters) => {
    try {
        setLoading(true);
        // Clear the inputs
        const arName = formData.arName.trim();
        const enName = formData.enName.trim();
        let barcode = formData.barcode.trim().replaceAll(' ', '');
        const quantity = Number(formData.quantity);
        const category = formData.category.trim();

        clearInputFieldError('arName');
        clearInputFieldError('enName');
        clearInputFieldError('barcode');
        clearInputFieldError('quantity');

        let isThereError = false;
        if (arName == null || arName == '') {
            showInputFieldError('arName', ' ادخل الاسم بالعربي ');
            isThereError = true;
        }
        if (enName == null || enName == '') {
            showInputFieldError('enName', ' ادخل الاسم بالانجليزي');
            isThereError = true;
        }
        if (barcode == '') barcode = null;
        if (quantity < 0) {
            showInputFieldError('quantity', 'الكمية يجب ان تكون اكبر من او تساوي صفر');
            isThereError = true;
        }

        if (isThereError) {
            setLoading(false);
            return;
        }


        // Send the Request
        const respone = await createNewItem({
            arName: arName,
            enName: enName,
            quantity: quantity,
            barcode: barcode,
            category: category
        });

        if (respone.status === 201) {
            inputSetters.setArName('');
            inputSetters.setEnName('');
            inputSetters.setCategory('GENERAL');
            inputSetters.setQuantity('');
            inputSetters.setBarcode('');
        }

    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.response) {
                if (error.response.status === 409) {
                    const errorMessage = error.response.data.message;
                    if (errorMessage.toLowerCase().includes('arabic name')) {
                        showInputFieldError('arName', ' هذا الاسم مستخدم بالفعل');
                    }
                    else if (errorMessage.toLowerCase().includes('english name')) {
                        showInputFieldError('enName', ' هذا الاسم مستخدم بالفعل');
                    }
                    else if (errorMessage.toLowerCase().includes('barcode')) {
                        showInputFieldError('barcode', ' هذا الباركود مستخدم بالفعل');
                    }
                }
                else if (error.response.status >= 500) {
                    alert("مشكلة في السيرفر");
                }
            }
            else {
                alert('تعذر الاتصال بالسيرفر');
            }
        }
        else {
            console.log(error);
        }
    }
    finally {
        setLoading(false);
    }

};

export const handleUpdateItem = async (formData, setLoading, setFormAttributes, selectedItem, setEditLock) => {
    try {
        const id = selectedItem.id;

        setLoading(true);
        // Clear the inputs
        const arName = formData.arName.trim();
        const enName = formData.enName.trim();
        let barcode = formData.barcode.trim().replaceAll(' ', '');
        const quantity = Number(formData.quantity);
        const category = formData.category.trim();

        clearInputFieldError('arName');
        clearInputFieldError('enName');
        clearInputFieldError('barcode');
        clearInputFieldError('quantity');

        let isThereError = false;
        if (arName == null || arName == '') {
            showInputFieldError('arName', ' ادخل الاسم بالعربي ');
            isThereError = true;
        }
        if (enName == null || enName == '') {
            showInputFieldError('enName', ' ادخل الاسم بالانجليزي');
            isThereError = true;
        }
        if (barcode == '') barcode = null;
        if (quantity < 0) {
            showInputFieldError('quantity', 'الكمية يجب ان تكون اكبر من او تساوي صفر');
            isThereError = true;
        }

        if (isThereError) {
            setLoading(false);
            return;
        }



        const respone1 = await updateItem(id, {
            arName: arName,
            enName: enName,
            barcode: barcode,
            category: category
        });


        let response2;
        if (respone1.status == 200) {
            response2 = await adjust(id, quantity);
        }

        if (respone1.status === 200 && response2.status === 200) {
            console.log("success");
        }

        setEditLock(true);

    } catch (error) {

        if (axios.isAxiosError(error)) {
            if (error.response) {
                let message = error.response.data.message;
                if (message) {
                    if (message === 'ARABIC_NAME_DUPLICATED') {
                        showInputFieldError('arName', '  هذا الاسم مستخدم بالفعل')
                    }
                    else if (message === 'ENGLISH_NAME_DUPLICATED') {
                        showInputFieldError('enName', '  هذا الاسم مستخدم بالفعل')
                    }
                    else if (message === 'BARCODE_DUPLICATED') {
                        showInputFieldError('barcode', '  هذا الباركود مستخدم بالفعل')
                    }
                }
            }
            else {
                alert('مشكلة في السيرفر');
            }
        }
        else {
            console.log(error);
            alert('مشكلة في الاتصال بالسيرفر');

        }
    }
    finally {
        setLoading(false);
    }
};

export const handlefindItemsByName = async (textSearch) => {
    try {
        // setLoading(true);
        let response;
        if (textSearch == null || textSearch.trim() == '') {
            response = await getItems();
        }
        else {
            response = await getItemsByName(textSearch);
        }


        if (response.status === 200) {
            return response.data;
        }

    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.response) {
                if (error.response.status >= 500) {
                    alert("مشكلة في السيرفر");
                }
                else if (error.response.status === 404) {
                    console.log("Not Found 404")
                }
            }
            else {
                alert('تعذر الاتصال بالسيرفر');
            }
        }
        else {
            console.log(error);
        }
        return [];
    }
};



const showInputFieldError = (labelName, message) => {
    const label = document.querySelector(`label[for="${labelName}"]`);

    let span = label.querySelector('span');

    if (span) {
        span.textContent = message;
    }
    else {
        span = document.createElement('span');
        span.classList.add('error');
        span.textContent = message;
        label.appendChild(span);
    }
    console.log(span);
};

const clearInputFieldError = (labelName) => {
    const label = document.querySelector(`label[for="${labelName}"]`);
    const span = label.querySelector('span');
    if (span) {
        span.remove();
    }
}