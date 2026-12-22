"""Generate Little paper moons, an original ambient instrumental for this portfolio.
No recordings, external samples or third-party compositions are used.
Run Python, then convert the generated WAV to MP3 with ffmpeg if desired.
"""
import math, wave, array, random
from pathlib import Path

RATE = 22050
BEAT = 0.72
BAR = BEAT * 4
CHORDS = [(50,57,60,65,69), (46,53,57,60,65), (48,55,59,62,67), (43,50,53,57,62),
          (50,57,60,65,69), (46,53,57,60,65), (48,55,59,62,67), (45,52,55,60,64)]
MELODY = [(0.5,74),(1.5,77),(3,76),(4.5,74),(6,72),(7,69),(8.5,71),(10,74),
          (12.5,69),(14,67),(16.5,74),(18,77),(20.5,76),(22,72),(24.5,74),(27,71),(28.5,69),(30,72)]
DURATION = BAR*len(CHORDS) + 2.2
samples = [0.] * int(RATE * DURATION)
def note(midi, at, length, strength, kind):
    start = int(at * RATE)
    end = min(len(samples),start+int(length*RATE))
    f = 440 * 2 ** ((midi-69)/12)
    for n in range(start,end):
        t = (n-start)/RATE
        if kind == 'pad':
            env=min(1,t/.55,max(0,(length-t)/.8))
            sig=(math.sin(2*math.pi*f*t)+0.26*math.sin(2*math.pi*f*2.002*t)+.12*math.sin(2*math.pi*f*3*t))/1.38
        else:
            env=min(1,t/.018)*math.exp(-2.6*t)*min(1,max(0,(length-t)/.14))
            sig=(math.sin(2*math.pi*f*t)+.35*math.sin(2*math.pi*f*2*t)+.12*math.sin(2*math.pi*f*3.01*t))/1.47
        samples[n]+=sig*env*strength
for index,chord in enumerate(CHORDS):
    begin=index*BAR
    for j,midi in enumerate(chord):
        note(midi,begin+.08*j,BAR+0.5,.034 if j else .055,'pad')
    for beat,j in [(0.25,2),(1.25,4),(2.1,3),(3.15,4)]:
        note(chord[j]+12,begin+beat*BEAT,1.3,.036,'bell')
for beat,midi in MELODY:
    note(midi,beat*BEAT,1.7,.079,'bell')
delay=int(.29*RATE)
for n in range(delay,len(samples)):
    samples[n] += samples[n-delay]*.12
for n in range(len(samples)):
    t=n/RATE
    samples[n]*=min(1,t/.45,(DURATION-t)/.9)
out=Path(__file__).resolve().parent.parent/'public'/'audio'/'little-paper-moons.wav'
out.parent.mkdir(parents=True,exist_ok=True)
pcm=array.array('h',(int(max(-1,min(1,s))*32767) for s in samples))
with wave.open(str(out),'wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(RATE);w.writeframes(pcm.tobytes())
print(out)
