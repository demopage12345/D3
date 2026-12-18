'use strict';
(() => {
  // Reuse the native elements that loaded the files, including their buffered data.
  const bank = document.getElementById('playback');
  const tracks = new Map();
  const connection = navigator.connection;
  const canPrefetch = !connection || (!connection.saveData && !/2g/.test(connection.effectiveType));
  const assets = window.D3Audio || {peaks: {}, mixes: {}};
  const embedded = window.D3Embedded || {};
  let active = null;
  let audio = null;
  let request = 0;
  let frame = 0;
  let lastPaint = 0;

  function trackFor(file) {
    let track = tracks.get(file);
    tracks.delete(file);
    if (track && track.error) {
      track.remove();
      track = null;
    }
    if (!track) {
      track = document.createElement('audio');
      track.preload = 'auto';
      track.setAttribute('playsinline', '');
      track.src = embedded[file] || file;
      bank.appendChild(track);
    }
    tracks.set(file, track);
    // Bound memory and in-flight downloads as the visitor browses clips.
    if (tracks.size > 6) {
      for (const [key, old] of tracks) {
        if (old === audio) continue;
        tracks.delete(key);
        old.removeAttribute('src');
        old.load();
        old.remove();
        break;
      }
    }
    return track;
  }

  function prepare(clip, side) {
    if (!canPrefetch || !clip) return;
    const name = clip.files ? clip.files[side + 1] : clip.file;
    if (assets.mixes[name]) trackFor(assets.mixes[name]);
  }

  function onMedia(name, handler) {
    bank.addEventListener(name, event => {
      if (event.target === audio) handler();
    }, true);
  }

  function tick() {
    if (!active || !active.playing) return;
    lastPaint = performance.now();
    active.changed(true);
    frame = requestAnimationFrame(tick);
  }

  function applyPosition() {
    if (!active || !active.pendingSeek || audio.readyState < 1) return;
    if (Math.abs(audio.currentTime - active.pos) > 0.001) audio.currentTime = active.pos;
    active.pendingSeek = false;
  }

  function fail(error) {
    if (!active) return;
    const player = active;
    player.pause();
    player.report(error && error.name === 'NotAllowedError'
      ? 'Playback was blocked. Tap Play to try again.'
      : 'Audio could not be loaded. Check your connection and try again.');
  }

  onMedia('loadedmetadata', applyPosition);
  // Safari may throttle animation frames while the audio clock keeps running.
  onMedia('timeupdate', () => {
    if (active && active.playing && performance.now() - lastPaint > 100) active.changed(true);
  });
  onMedia('playing', () => {
    if (!active || audio.paused) return;
    applyPosition();
    active.waiting = false;
    active.playing = true;
    if (active.clip.files) prepare(active.clip, 1 - active.side);
    active.changed();
    cancelAnimationFrame(frame);
    tick();
  });
  onMedia('pause', () => {
    if (active && audio.paused && !audio.ended && !audio.error) active.pause();
  });
  onMedia('ended', () => {
    if (active && audio.ended) active.pause(true);
  });
  onMedia('error', () => {
    if (audio.error) fail(audio.error);
  });
  window.addEventListener('pagehide', () => {
    if (active) active.pause();
  });

  class Player {
    static preload(clip) {
      prepare(clip, 1);
    }

    constructor(changed, report) {
      this.changed = changed;
      this.report = report;
      this.muted = [false, false];
      this.side = 1;
      this.loop = false;
      this.speed = 1;
      this.waiting = this.playing = false;
      this.pos = 0;
    }

    set(clip) {
      this.pause();
      this.clip = clip;
      prepare(clip, this.side);
      this.duration = clip.duration;
      this.pos = 0;
      this.waves = (clip.files || [clip.file]).map(file => assets.peaks[file] || []);
      this.changed();
    }

    // Both systems and their isolated tracks share the same time base.
    get source() {
      const {file, files} = this.clip;
      if (!files) return assets.mixes[file] || file;
      const assistant = files[this.side + 1];
      if (this.muted[1]) return files[0];
      if (this.muted[0]) return assistant;
      return assets.mixes[assistant];
    }

    get position() {
      if (active !== this || this.pendingSeek || audio.readyState < 1) return this.pos;
      return Math.min(this.duration, audio.currentTime);
    }

    play() {
      if (active === this) return;
      if (active) active.pause();
      if (this.pos >= this.duration - 0.015) this.pos = 0;
      active = this;
      this.start();
    }

    start() {
      const id = ++request;
      const file = this.source;
      cancelAnimationFrame(frame);
      this.waiting = true;
      this.playing = false;
      this.pendingSeek = true;
      try {
        if (!file) throw new Error('Missing audio mix');
        const next = trackFor(file);
        if (audio && next !== audio) audio.pause();
        audio = next;
        audio.muted = this.muted.every(Boolean);
        audio.loop = this.loop;
        audio.defaultPlaybackRate = audio.playbackRate = this.speed;
        applyPosition();
        // Call play synchronously from the user gesture, even on a cold cache.
        const started = audio.play();
        if (started) started.catch(error => {
          if (id === request) fail(error);
        });
        this.changed();
      } catch (error) {
        fail(error);
      }
    }

    pause(reset = false) {
      if (active !== this) return;
      ++request;
      cancelAnimationFrame(frame);
      this.pos = reset ? 0 : this.position;
      this.playing = this.waiting = false;
      active = null;
      if (audio) audio.pause();
      this.changed();
    }

    toggle() {
      if (active === this) this.pause();
      else this.play();
    }

    seek(t) {
      this.pos = Math.max(0, Math.min(t, this.duration));
      if (active === this) {
        this.pendingSeek = true;
        applyPosition();
      }
      this.changed();
    }

    mix() {
      if (active !== this) {
        prepare(this.clip, this.side);
        return;
      }
      if (tracks.get(this.source) === audio) {
        audio.muted = this.muted.every(Boolean);
        return;
      }
      this.pos = this.position;
      this.start();
    }

    setSpeed(value) {
      this.speed = value;
      if (active === this) audio.defaultPlaybackRate = audio.playbackRate = value;
    }

    setLoop(value) {
      this.loop = value;
      if (active === this) audio.loop = value;
    }
  }
  window.D3Player = Player;
})();
