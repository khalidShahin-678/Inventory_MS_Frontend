import React from 'react'
import { handlefindItemsByName } from '../../sections/items/Functions'
function SearchBar({ textSearch, setTextSearch, setItems, categoryFilter, setCategoryFilter, nameDispaly, setNameDisplay }) {

    const handleSearch = async (e) => {
        if (e.key === 'Enter') {
            const itemsData = await handlefindItemsByName(textSearch);
            setItems(itemsData);
        }
    }

    return (
        <div className='search-bar'>
            {/* Text search field */}
            <input className='app-control' type='text' value={textSearch} onKeyDown={(e) => { handleSearch(e) }} onChange={(e) => { setTextSearch(e.target.value) }} placeholder='ابحث ...' />
            {/* Category filter field */}
            <select id='category' name='category' className="app-control" value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value) }}>
                <option value={'ALL'}>الكل</option>
                <option value={'GENERAL'}>عام</option>
                <option value={'TAB'}>اقراص</option>
                <option value={'SYRUP'}>شراب</option>
                <option value={'CREAM'}>كريم</option>
                <option value={'VIAL'}>حقن</option>
                <option value={'SUPP'}>لبوس</option>
            </select>
            {/* Name display field (arabic or english) */}
            <select id='nameDisplay' name='nameDisplay' className='app-control' value={nameDispaly} onChange={(e) => { setNameDisplay(e.target.value) }}>
                <option value={'enName'}>الاسم بالانجليزي</option>
                <option value={'arName'}>الاسم بالعربي</option>
            </select>
        </div>
    )
}

export default SearchBar