#!/bin/bash
# frames.sh <folder with make-left.mp4 and open-right.mp4>: the scenes used, 30 frames a second, 2x enlarged, named by frame number in the recording
S=$1; cd "$(dirname "$0")"; mkdir -p f
for f in "l make-left" "r open-right"; do set -- $f; ffmpeg -v error -y -i $S/$2.mp4 -vf "select='between(t,5.5,12.8)+between(t,13,22.6)+between(t,56,67.6)+between(t,68.4,75.2)',scale=iw*2:ih*2:flags=lanczos,unsharp=5:5:0.5" -fps_mode passthrough -frame_pts 1 -enc_time_base 1/30 -q:v 2 f/$1%d.jpg & done; wait
