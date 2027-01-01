# 先准备：把 NotoSerifSC.ttf、LongCang-Regular.ttf（Google Fonts，OFL）放进 .work/，再 python3 -m venv .work/py && .work/py/bin/pip install fonttools brotli
# 按源码里出现的字裁字体（卷头写的机构名用到别的字时回退到系统宋体）
set -e; cd "$(dirname "$0")/.."
cat src/*.js src/index.html | .work/py/bin/python -c "import sys;print(''.join(sorted(set(sys.stdin.read())|set('公司教育培训学校中心考研国省事业单位招聘面授系统精品冲刺班北京上海广州深圳成都武汉南西安杭重庆天津第一二三四五六七八九十零年月日期老师同图形'))))" > .work/chars.txt
f(){ .work/py/bin/pyftsubset .work/$1 --text-file=.work/chars.txt --unicodes=U+20-7E --flavor=woff2 --output-file=web/$2 --layout-features='kern'; }
f NotoSerifSC.ttf serif.woff2 & f LongCang-Regular.ttf hand.woff2 & wait; ls -la web/*.woff2 | awk '{print $5,$9}'
