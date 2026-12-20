#!/bin/bash
T=(500 3100 6350 9800 14300 19600 23500 28600 33200)
ins=(); fl=""; lab=""
for i in 0 1 2 3 4 5 6 7 8; do n=$(printf "%02d" $((i+1))); ins+=(-i vo/l$n.wav); fl+="[$i]adelay=${T[$i]}|${T[$i]}[a$i];"; lab+="[a$i]"; done
ffmpeg -loglevel error -y "${ins[@]}" -i music2.wav -filter_complex "${fl}${lab}amix=inputs=9:normalize=0,apad=whole_dur=40,atrim=0:40,highpass=f=90,acompressor=threshold=-18dB:ratio=3:makeup=6,volume=1.6,asplit=2[vo][vsc];[9:a]volume=.75[m0];[m0][vsc]sidechaincompress=threshold=0.03:ratio=8:attack=15:release=350[md];[vo]pan=stereo|c0=c0|c1=c0[vos];[md][vos]amix=inputs=2:normalize=0,alimiter=limit=.95[out]" -map "[out]" -ar 44100 mix.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 mix.wav
ffmpeg -i mix.wav -af volumedetect -f null - 2>&1 | grep -E "mean_vol|max_vol"
