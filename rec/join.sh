#!/bin/zsh
# zsh rec/join.sh 成片.mp4：按 cue.json 的顺序拼镜头，配上 .work/mix.wav，响度对到 -14 LUFS
set -e;. tools/env;out=$1;L=.work/list.txt
node -e "const C=JSON.parse(require('fs').readFileSync('rec/cue.json'));console.log(C.order.map(k=>\"file '$PWD/rec/out/\"+k+\".mp4'\").join('\n'))" > $L
m=$(ffmpeg -hide_banner -i .work/mix.wav -af loudnorm=I=-14:TP=-1.2:LRA=9:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo $m | node -p "JSON.parse(require('fs').readFileSync(0))['$1']"; }
ffmpeg -v error -y -f concat -safe 0 -i $L -i .work/mix.wav -map 0:v -map 1:a -af "loudnorm=I=-14:TP=-1.2:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" -vf "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset slow -crf 17 -r 30 -c:a aac -b:a 192k -movflags +faststart -shortest $out
ffmpeg -hide_banner -i $out 2>&1 | grep -E 'Duration|Stream' || true
