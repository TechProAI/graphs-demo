import { List } from 'react-window'
import type { RowComponentProps } from 'react-window'

import './VirtualList.css'


function Row({
    index,
    style,
    ariaAttributes,
}: RowComponentProps) {

    return (
        <div
            {...ariaAttributes}
            style={style}
            className='virtual-row'
        >
            Alert #{index + 1}
        </div>
    )
}

export default function VirtualList() {

    return (
        <div className='virtual-list-container'>
            <h3>Manufacturing Alerts</h3>

            <List
                rowComponent={Row}
                rowCount={10000}
                rowHeight={50}
                rowProps={{}}
                overscanCount={3}
                style={{ height: 300 }}
            />
        </div>
    )
}