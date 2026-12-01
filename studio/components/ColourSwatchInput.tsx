import {set, unset, type StringInputProps} from 'sanity'
import {projectColours} from '../schemas/colours'

export function ColourSwatchInput(props: StringInputProps) {
  const {value, onChange, readOnly} = props
  const current = projectColours.find((colour) => colour.value.toLowerCase() === value?.toLowerCase())

  return (
    <div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
        {projectColours.map((colour) => {
          const selected = colour === current
          return (
            <button
              key={colour.value}
              type="button"
              title={colour.title}
              aria-label={colour.title}
              aria-pressed={selected}
              disabled={readOnly}
              onClick={() => onChange(selected ? unset() : set(colour.value))}
              style={{
                width: 44,
                height: 44,
                borderRadius: 4,
                cursor: readOnly ? 'default' : 'pointer',
                background: colour.value,
                border: '1px solid rgba(0, 0, 0, 0.15)',
                outline: selected ? '2px solid #231F20' : 'none',
                outlineOffset: 2,
              }}
            />
          )
        })}
      </div>
      <p style={{margin: '8px 0 0', fontSize: 13, opacity: 0.7}}>{current ? current.title : 'No colour selected'}</p>
    </div>
  )
}
