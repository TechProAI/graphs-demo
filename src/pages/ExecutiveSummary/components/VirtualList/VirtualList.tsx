import { useCallback, useRef, useState } from 'react';
import { List, useDynamicRowHeight, type RowComponentProps } from 'react-window';
import { alerts, type Alert } from '../../../../data/alerts';
import css from './VirtualList.module.css';

const columns = ['Severity', 'Alert', 'Evidence', 'Plant', 'Line', 'Risk', 'FPY', 'Age', 'Action'];

interface AlertRowProps {
  alerts: Alert[];
  onInvestigate: (item: Alert) => void;
}

function AlertRow({
  index, style, ariaAttributes, alerts, onInvestigate,
}: RowComponentProps<AlertRowProps>) {
  const item = alerts[index];
  // An array can have length 10,000 but contain empty slots. Make failures visible.
  if (!item || typeof item.risk !== 'number' || typeof item.fpy !== 'number') {
    return (
      <div {...ariaAttributes} style={style} className={css.warning}>
        Check alerts[{index}]. Expected an alert with numeric risk and fpy.
      </div>
    );
  }

  return (
    <div {...ariaAttributes} style={style} className={css.row} data-alert-index={index}>
      <span className={css.badge} data-severity={item.severity}>{item.severity}</span>
      <strong>{item.title}</strong>
      <span className={css.evidence}>
        {item.line} risk index {item.risk.toFixed(2)}, first pass yield {item.fpy.toFixed(1)}%
      </span>
      <span>{item.plant}</span>
      <span>{item.line}</span>
      <span>{item.risk.toFixed(2)}</span>
      <span>{item.fpy.toFixed(1)}%</span>
      <span className={css.muted}>{item.age}</span>
      <button type="button" onClick={() => onInvestigate(item)}>Investigate</button>
    </div>
  );
}

type Range = { startIndex: number; stopIndex: number };

export default function VirtualList() {
  const [range, setRange] = useState<Range | null>(null);
  const [selected, setSelected] = useState<Alert | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const onInvestigate = useCallback((item: Alert) => {
    setSelected(item);
    dialog.current?.showModal();
  }, []);
  const reportRows = useCallback((visible: Range, mounted: Range) => {
    console.log('Visible rows:', visible);
    console.log('Mounted rows:', mounted);
    setRange(mounted)
  }, []);
  const rowHeight = useDynamicRowHeight({
    defaultRowHeight: 100,
  })

  return (
    <section className={css.panel} aria-label="Remaining queue">
      <h3>Remaining queue</h3>
      {/* The outer panel handles horizontal scrolling for both header and rows. */}
      <div className={css.horizontal}>
        <div className={css.table}>
          <div className={css.header}>
            {columns.map(column => <span key={column}>{column}</span>)}
          </div>
          {/* List owns vertical scrolling. Give it a real, nonzero height. */}
          {alerts.length === 0 ? <p>No alerts available.</p> : (
            <List
              aria-label="Manufacturing alerts"
              className={css.body}
              style={{ height: 350, width: '100%' }}
              rowComponent={AlertRow}
              rowCount={alerts.length}
              rowHeight={rowHeight}
              rowProps={{ alerts, onInvestigate }}
              overscanCount={3}
              onRowsRendered={reportRows}
            />
          )}
        </div>
      </div>
      <footer>
        <span>Mounted rows: <b>{range ? range.stopIndex - range.startIndex + 1 : 0}</b></span>
        <span>Total records: {alerts.length.toLocaleString('en-US')}</span>
      </footer>
      <dialog ref={dialog} aria-label="Alert details">
        {selected && <>
          <strong>Alert #{selected.id} · {selected.title}</strong>
          <p>{selected.plant} · {selected.line} · {selected.severity}</p>
          <p>Risk {selected.risk.toFixed(2)} · FPY {selected.fpy.toFixed(1)}% · {selected.age}</p>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </>}
      </dialog>
    </section>
  );
}
