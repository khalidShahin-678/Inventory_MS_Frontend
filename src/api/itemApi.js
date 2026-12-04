import axiosClient from './axiosClient';


// Get all items
export const getItems = async () => {
    const response = await axiosClient.get('/items');
    return response;
};

// Get item by {id}
export const getItemById = async (id) => {
    const response = await axiosClient.get(`/items/${id}`);
    return response;
}

// Get item by {barcode}
export const getItemByBarcode = async (barcode) => {
    const response = await axiosClient.get(`/items/barcode/${barcode}`);
    return response;
};

// Get items by {category}
export const getItemsByCategory = async (category) => {
    const response = await axiosClient.get(`/items/category/${category.toUpperCase()}`);
    return response;
};

// Get items by {name}
export const getItemsByName = async (name) => {
    const response = await axiosClient.get(`/items/name/${name}`);
    return response;
};

// Post new item (Create new Item)
export const createNewItem = async (itemData) => {
    const response = await axiosClient.post(`/items`, itemData);
    return response;
};

// Put item (Update item data)
export const updateItem = async (id, newItemData) => {
    const response = await axiosClient.put(`/items/${id}`, newItemData);
    return response;
};