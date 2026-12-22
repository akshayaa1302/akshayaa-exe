import { Plus, Trash2 } from 'lucide-react'
import { noteColors, type StickyNote } from '../../data/desktopSettings'

interface Props {
  notes: StickyNote[]
  onAdd: () => void
  onUpdate: (id: string, changes: Partial<Pick<StickyNote, 'text' | 'color'>>) => void
  onDelete: (id: string) => void
}

export default function StickyNotes({ notes, onAdd, onUpdate, onDelete }: Props) {
  return (
    <section className="sticky-app">
      <div className="sticky-app-toolbar">
        <p>Saved on this browser only.</p>
        <button className="retro-action" type="button" disabled={notes.length >= 12} onClick={onAdd}><Plus size={15}/> New note</button>
      </div>
      {notes.length === 0 && <p className="sticky-empty">Create a little reminder.</p>}
      <div className="sticky-list">
        {notes.map((note, i) => (
          <div className={`sticky-editor sticky-${note.color}`} key={note.id}>
            <label className="sr-only" htmlFor={`sticky-text-${note.id}`}>Note {i + 1}</label>
            <textarea id={`sticky-text-${note.id}`} value={note.text} maxLength={280} rows={4} placeholder="Write a little note…"
              onChange={event => onUpdate(note.id, { text: event.target.value })}/>
            <div className="sticky-editor-footer">
              <div className="sticky-colors" role="group" aria-label={`Colour for note ${i + 1}`}>
                {noteColors.map(color => <button key={color} type="button" title={color} aria-label={`${color} note`}
                  aria-pressed={color === note.color} className={`sticky-swatch sticky-${color}`}
                  onClick={() => onUpdate(note.id, { color })}/>)}
              </div>
              <button type="button" title="Delete note" aria-label={`Delete note ${i + 1}`} className="sticky-delete" onClick={() => onDelete(note.id)}><Trash2 size={16}/></button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
