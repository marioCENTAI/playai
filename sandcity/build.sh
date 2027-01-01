# builds the game into out/ ; "bash build.sh site" leaves out the test buttons
set -e; cd "$(dirname "$0")"; TOOLS=${TOOLS:-/tmp/tools}; OUT=${OUT:-/tmp/thaw/out}; mkdir -p $OUT
NODE_PATH=$TOOLS/node_modules $TOOLS/node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2020,safari15 --outfile=$OUT/game.js --log-level=warning
python3 - $TOOLS/node_modules/@fontsource $OUT ${1:-private} <<'P'
import sys,base64,re
F,O,M=sys.argv[1:]; b=lambda p:base64.b64encode(open(F+'/'+p,'rb').read()).decode(); s=open('page.html').read(); f=''
for n,w,p in [('Rakkas',400,'rakkas/files/rakkas-latin-400-normal.woff2'),('Baloo',700,'baloo-2/files/baloo-2-latin-700-normal.woff2'),('Baloo',800,'baloo-2/files/baloo-2-latin-800-normal.woff2')]: f+="@font-face{font-family:%s;font-weight:%d;src:url(data:font/woff2;base64,%s) format('woff2')}\n"%(n,w,b(p))
s=s.replace('/*FONTS*/',f)
if M=='site': s=re.sub(r'<!--TEST-->.*?<!--/TEST-->','',s,flags=re.S); s=re.sub(r'<meta name="claude:search".*?>\n','',s)
open(O+'/index.html','w').write(s)
P
ls -la $OUT
