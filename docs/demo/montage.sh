#!/usr/bin/env bash
# Assemble les clips en une seule video MP4 (ffmpeg). Usage : montage.sh <dossier_clips> <sortie.mp4> <chemin_ffmpeg>
# Chaque element : fichier:debut:fin:vitesse (fin = 9999 pour "jusqu'a la fin"). Les attentes sont accelerees.
C="$1"; OUT="$2"; FF="$3"
LIST="e1-terminal:0:78:1.5 e1-terminal:78:233:30 e1-terminal:233:9999:1.3 e2-attente:0:9999:6 e3-terminal-fin:0:9999:1.7 \
a-jenkins-build:0:9999:1.5 b-jenkins-attente:0:9999:14 c-jenkins-resultat:0:9999:1.5 d-outils:0:8:1 d2-sonar:0:9999:1.5 d3-grafana-prom:0:9999:1.5"
args=(); filt=""; i=0; declare -A idx
for it in $LIST; do
  IFS=: read -r n s e v <<< "$it"
  f="$C/$n.webm"; [ -f "$f" ] || f="$C/$n.mp4"; [ -f "$f" ] || { echo "manque $n" >&2; continue; }
  args+=(-i "$f")
  filt+="[$i:v]trim=start=$s:end=$e,setpts=(PTS-STARTPTS)/$v,fps=15,scale=1280:800,setsar=1[v$i];"; i=$((i+1))
done
cat=""; for ((k=0;k<i;k++)); do cat+="[v$k]"; done
"$FF" -y -v error "${args[@]}" -filter_complex "${filt}${cat}concat=n=$i:v=1:a=0[out]" -map "[out]" \
  -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -movflags +faststart "$OUT" && ls -lh "$OUT"
