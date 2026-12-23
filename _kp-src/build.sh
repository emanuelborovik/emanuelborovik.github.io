#!/bin/sh
# Baut den Guide neu: _kp-src -> ../kp-2612/index.html (+ version.json fuer Auto-Update)
set -e
cd "$(dirname "$0")"
mkdir -p build
{ cat head.html; echo '<script src="https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js"></script>'; echo -n '<script>{const D='; cat osm/mapdata.json; echo ';'; echo -n 'const GR='; cat osm/graph.json; echo ';'; cat js/parts_head.js js/parts_fz.js js/parts_q.js js/parts_map6.js js/parts_sections.js js/parts_marks.js js/parts_legend.js js/parts_where.js js/parts_tap.js js/parts_photos.js js/parts_live.js js/parts_wx.js js/parts_mine.js js/parts_sync.js; echo '}</script></body></html>'; } > build/index.html
python3 make_gh.py
node -e "const s=require('fs').readFileSync('build/index.html','utf8');new Function([...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1]);console.log('syntax ok')"
