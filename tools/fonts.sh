# First put NotoSerifSC.ttf and LongCang-Regular.ttf (Google Fonts, OFL) in .work/, then: python3 -m venv .work/py && .work/py/bin/pip install fonttools brotli
# Subset the fonts to the characters used in the source (other characters in an academy's name fall back to the system serif)
set -e; cd "$(dirname "$0")/.."
cat src/*.js src/index.html | .work/py/bin/python -c "import sys;print(''.join(sorted(set(sys.stdin.read())|set('\u516c\u53f8\u6559\u80b2\u57f9\u8bad\u5b66\u6821\u4e2d\u5fc3\u8003\u7814\u56fd\u7701\u4e8b\u4e1a\u5355\u4f4d\u62db\u8058\u9762\u6388\u7cfb\u7edf\u7cbe\u54c1\u51b2\u523a\u73ed\u5317\u4eac\u4e0a\u6d77\u5e7f\u5dde\u6df1\u5733\u6210\u90fd\u6b66\u6c49\u5357\u897f\u5b89\u676d\u91cd\u5e86\u5929\u6d25\u7b2c\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341\u96f6\u5e74\u6708\u65e5\u671f\u8001\u5e08\u540c\u56fe\u5f62'))))" > .work/chars.txt
f(){ .work/py/bin/pyftsubset .work/$1 --text-file=.work/chars.txt --unicodes=U+20-7E --flavor=woff2 --output-file=web/$2 --layout-features='kern'; }
f NotoSerifSC.ttf serif.woff2 & f LongCang-Regular.ttf hand.woff2 & wait; ls -la web/*.woff2 | awk '{print $5,$9}'
