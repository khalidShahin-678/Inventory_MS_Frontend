import axiosClient from './axiosClient';


export const adjust = async (id, quantity) => {
    const respone = await axiosClient.post('/batches', {
        type: 'ADJUST',
        transactionBatchRequestsList: [{
            itemId: id,
            transactionQuantity: quantity
        }]
    });
    return respone;
} 