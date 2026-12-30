/** The drawing for one service: the same shapes the customer and partner apps use. */
export function ServiceGlyph({ id, size, color = '#FFFFFF', accent = color, cut = 'transparent', className }: { id: string; size: number; color?: string; accent?: string; cut?: string; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {id === 'plumber' && (<>
        <rect x="21" y="12" width="22" height="7" rx="3.5" fill={color} />
        <rect x="29" y="17" width="6" height="9" fill={color} />
        <path d="M10 25h30a12 12 0 0 1 12 12v5H41v-3a3 3 0 0 0-3-3H10a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" fill={color} />
        <rect x="13" y="25" width="4" height="11" fill={cut} />
        <path d="M46.5 46c3.3 4.2 5.5 7 5.5 9.6a5.5 5.5 0 0 1-11 0c0-2.6 2.2-5.4 5.5-9.6Z" fill={accent} />
      </>)}
      {id === 'electrician' && (<>
        <path d="M32 8a17 17 0 0 0-9.5 31.1V44h19v-4.9A17 17 0 0 0 32 8Z" fill={color} />
        <rect x="23.5" y="46.5" width="17" height="4.5" rx="2.25" fill={color} opacity="0.9" />
        <rect x="27" y="53" width="10" height="4.5" rx="2.25" fill={color} opacity="0.75" />
        <path d="M34.5 15 25 28.5h6.5L29.5 38l9.5-13.5h-6.5l2-9.5Z" fill={cut === 'transparent' ? accent : cut} />
        <path d="M52 12l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill={accent} />
      </>)}
      {id === 'car_mechanic' && (<>
        <rect x="11" y="41" width="9" height="11" rx="3.5" fill={color} opacity="0.8" />
        <rect x="44" y="41" width="9" height="11" rx="3.5" fill={color} opacity="0.8" />
        <path d="M15 30l3.4-9.4A5 5 0 0 1 23.1 17.3h17.8a5 5 0 0 1 4.7 3.3L49 30a6 6 0 0 1 6 6v7a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3v-7a6 6 0 0 1 6-6Z" fill={color} />
        <path d="M20.5 29l2.3-6.4a1.5 1.5 0 0 1 1.4-1h15.6a1.5 1.5 0 0 1 1.4 1L43.5 29Z" fill={cut} />
        <circle cx="18" cy="37.5" r="3.4" fill={accent} />
        <circle cx="46" cy="37.5" r="3.4" fill={accent} />
        <rect x="26" y="36" width="12" height="3.4" rx="1.7" fill={cut} />
      </>)}
      {id === 'washroom_cleaner' && (<>
        <path d="M20 11h17a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H27l-7 5v-5.5Z" fill={color} />
        <rect x="40" y="13.5" width="6" height="5" rx="1.5" fill={color} />
        <rect x="25" y="21" width="9" height="9" fill={color} />
        <path d="M21 29h17a5 5 0 0 1 5 5v17a5 5 0 0 1-5 5H21a5 5 0 0 1-5-5V34a5 5 0 0 1 5-5Z" fill={color} />
        <path d="M29.5 34.5 31.8 40l5.5 2.3-5.5 2.3-2.3 5.5-2.3-5.5-5.5-2.3 5.5-2.3 2.3-5.5Z" fill={cut === 'transparent' ? accent : cut} />
        <circle cx="51.5" cy="10" r="2" fill={accent} /><circle cx="55" cy="16" r="2" fill={accent} /><circle cx="51.5" cy="22" r="2" fill={accent} />
      </>)}
    </svg>
  );
}
