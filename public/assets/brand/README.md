# Brand assets

All logo files live here. Everything is derived from the supplied master
`19xxco-logo-original.png` (black background, 500×500). Never re-export from a
screenshot — always regenerate from the original.

| File | Size | Use |
|---|---|---|
| `19xxco-logo-original.png` | 500×500 | Master artwork, untouched (opaque black background). Source of truth. |
| `19xxco-logo.png` | 351×320 | Full lockup, transparent background, trimmed. Hero, footer, print, OG image. |
| `19xxco-mark.png` | 249×202 | The "19" glyph alone, transparent. Navbar, small spaces. |
| `icon-512.png` | 512×512 | App icon / PWA icon. White mark on a `#0a0016` circle. |
| `apple-touch-icon.png` | 180×180 | iOS home-screen icon. |
| `favicon-32.png` | 32×32 | PNG favicon fallback. |
| `favicon.ico` | 16/32/48/64 | Browser tab icon. |

`src/app/icon.png`, `src/app/apple-icon.png` and `src/app/favicon.ico` are copies
of the files above — Next.js picks them up automatically for metadata.

## Rules

- The logo is **white on transparent**, so it only works on dark backgrounds.
  Never place it on white; if a light surface is ever needed, make a dark
  variant from the master first.
- Keep clear space around the lockup equal to roughly the height of the "1".
- Minimum sizes: full lockup 120 px wide, mark 16 px.
- Use `src/components/ui/Logo.tsx` rather than referencing the files directly,
  so sizes and alt text stay consistent.

## Regenerating

The transparency was created by un-matting the pure-black background
(alpha = luminance, colour unpremultiplied), then isolating the "19" glyph by
connected-component analysis. Any re-export should use the same approach —
a naive "remove black" key will chew up the gradient EST 2019 badge.
