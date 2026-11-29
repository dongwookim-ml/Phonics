# Bundled fonts

- **Pretendard Variable 1.3.9**, by Kil Hyung-jin, is the Korean interface
  font. The unmodified WOFF2 file comes from
  https://github.com/orioncactus/pretendard/tree/v1.3.9/packages/pretendard/dist/web/variable/woff2.
  See `Pretendard-LICENSE.txt` for its SIL Open Font License 1.1.
- **Baloo 2 Variable**, by Ek Type, is the existing English learning font.
  The variable TTF from https://github.com/google/fonts/tree/main/ofl/baloo2
  was converted losslessly to WOFF2 using fontTools on 2026-11-29.
  See `Baloo2-OFL.txt` for its SIL Open Font License 1.1.

The game serves these files locally. CSS declares the supported weight
ranges and uses `font-display: swap`; canvas label measurements refresh
after the fonts finish loading.
