import { wallpapers, type WallpaperId } from '../../data/desktopSettings'

export default function WallpaperSettings({ value, onChange }: { value: WallpaperId; onChange: (value: WallpaperId) => void }) {
  return (
    <section className="wallpaper-app">
      <p>Choose a background for your desktop. Your choice is saved in this browser.</p>
      <div className="wallpaper-options" role="group" aria-label="Wallpaper presets">
        {wallpapers.map(item => (
          <button type="button" key={item.id} aria-pressed={item.id === value}
            className={`wallpaper-option ${item.id === value ? 'wallpaper-selected' : ''}`} onClick={() => onChange(item.id)}>
            <span className={`wallpaper-swatch wallpaper-${item.id}`} aria-hidden="true"/>
            <strong>{item.label}</strong>
            <span>{item.description}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
