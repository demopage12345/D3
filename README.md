# D3 review demo

Open `index.html` in a browser. All media and fonts are local. The page has no analytics or model backend. The abstract is the English text from the manuscript. The four PNG files reproduce Fig. 1 and Tables 1–3.

## Audio

- The system-state example uses one synthetic recording of “1368” in both conditions from Fig. 1.
- The full-duplex comparisons use synthetic speech and scripted responses. Each clip has three time-aligned WAV files in the order passenger, assistant A and assistant B. The two sets of assistant subtitles are in `captions`. Times are seconds from the start of the clip.
- The ASR examples use three voice-masked recordings. The voice transformation changes pitch and formants. These files preserve timing and background sounds. Voice masking does not guarantee anonymity. The labels are the paper’s decisions, not predictions made on the modified audio. The ASR and reference transcripts appear verbatim as printed in Table 4.

## Editing

Edit `content.js` to adjust the audio filenames, durations, captions, transcripts or playback gains. Use the original wording from Table 4 for both transcript fields. The `playbackGain` setting only affects listening volume. Reset it to 1 and check levels when replacing a clip. Use only voice-masked or synthetic audio in this directory and in any exported page.

To refresh the local audio cache after changing media, run `python3 build_offline.py` from this directory. To refresh the cache and export one self-contained HTML file, run `python3 build_offline.py --export D3-demo.html`. This script uses the Python standard library. Only the WAV files referenced in `content.js` are embedded.

For live editing, run `python3 -m http.server 8000 --bind 127.0.0.1` here and open http://127.0.0.1:8000/ in a browser. When served over HTTP the page reads WAV files directly. The cache is only needed when opening `index.html` from the filesystem.
