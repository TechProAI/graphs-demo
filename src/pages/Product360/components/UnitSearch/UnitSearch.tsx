import {Search, Bell, Sun} from 'lucide-react'

import './UnitSearch.css'

export default function UnitSearch() {
    return (
        <div className="unit-search-container">
            <p className="unit-search-header">Resolve Any Unit</p>
            <div className="unit-search-main">
                <div className='unit-search-input'>
                    <Search size={15} className='search-icon'/>
                    <input type="text" placeholder='Serial number, model, reference, customer or plant…'/>
                </div>
                <div className='unit-attention-btn'>
                    <Bell size={15}/>
                    <p>Next unit needing attention {'(300)'}</p>
                </div>
                <div className='random-unit-buton'>
                    <Sun size={15}/>
                    <p>Random unit</p>
                </div>
                <div className='serialised-unit'>
                    <p className='serialised-unit-title'>Serialised units indexed</p>
                    <p className='serialised-unit-value'>640</p>
                </div>
            </div>
        </div>
    )
}