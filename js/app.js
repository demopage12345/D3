'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const {states, duplex, asr} = window.D3_DEMO;
  const [ride] = duplex.find(group => group.id === 'ride').clips;
  const systems = ['Cascaded', 'Cascaded with D3'];

  const shapes = {
    play: 'M6 4.6a1 1 0 0 1 1.5-.9l13 7.4a1 1 0 0 1 0 1.8l-13 7.4a1 1 0 0 1-1.5-.9Z',
    pause: 'M5.5 4h4v16h-4zM14.5 4h4v16h-4z',
    check: 'M4 12.5l5 5L20 6.5',
    x: 'M5 5l14 14M5 19 19 5',
    expand: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
    car: 'm4.5 10 1.9-4.5A1.7 1.7 0 0 1 8 4.5h8a1.7 1.7 0 0 1 1.6 1l1.9 4.5m-15 0h15L21 12v6H3v-6zM3 9.5l1.5.5M19.5 10l1.5-.5M4 18v2h2v-2m12 0v2h2v-2M7 14h1m8 0h1',
    mic: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-4 0h8',
    captions: 'M4 4.5h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM10 10a2.5 2.5 0 1 0 0 4m8-4a2.5 2.5 0 1 0 0 4',
    loop: 'M4 11V9a4 4 0 0 1 4-4h12m-3-3 3 3-3 3M20 13v2a4 4 0 0 1-4 4H4m3 3-3-3 3-3'
  };
  function icon(name) {
    const fill = ['play', 'pause'].includes(name) ? 'currentColor' : 'none';
    return `<svg class="icon" viewBox="0 0 24 24" fill="${fill}" aria-hidden="true"><path d="${shapes[name]}"/></svg>`;
  }
  document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon));

  let errorTimer;
  function report(message) {
    const alert = $('#error');
    alert.textContent = message;
    alert.hidden = false;
    clearTimeout(errorTimer);
    errorTimer = setTimeout(() => alert.hidden = true, 6000);
  }

  // Peaks come from the WAV sources. All three ride tracks share one time scale.
  function drawWave(canvas, peaks) {
    const ratio = Math.min(window.devicePixelRatio || 1, 3);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    const ctx = canvas.getContext('2d');
    ctx.scale(ratio, ratio);
    const count = Math.max(1, Math.floor(w / (w < 360 ? 2.5 : 2.8)));
    const step = w / count;
    ctx.lineWidth = step * 0.61;
    ctx.strokeStyle = getComputedStyle(canvas).color;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const begin = Math.floor(i * peaks.length / count);
      const end = Math.ceil((i + 1) * peaks.length / count);
      let sum = 0;
      for (let j = begin; j < end; j++) sum += peaks[j];
      const level = sum / (end - begin) / 255;
      const height = Math.max(0.2, level * (h / 2 - 2));
      const x = (i + 0.5) * step;
      ctx.moveTo(x, h / 2 - height);
      ctx.lineTo(x, h / 2 + height);
    }
    ctx.stroke();
  }

  const seconds = t => t.toFixed(2) + ' s';
  const percent = (t, duration) => (100 * t / duration) + '%';
  function band(start, end, duration) {
    return `<span class="band" style="left:${percent(start, duration)};width:${percent(end - start, duration)}"></span>`;
  }

  function makePlayer(root, clip, label, side) {
    const full = Boolean(clip.events);
    const bands = full ? clip.events.map(e => band(e.start, e.end, clip.duration)).join('')
      : clip.focusEnd ? band(0, clip.focusEnd, clip.duration) : '';
    const timer = '<span class="duration"></span>';
    const channel = (letter, cls, name) => `
      <div class="channel ${cls}">
        <b class="channel-letter" aria-hidden="true">${letter}</b>
        <canvas role="img" aria-label="${name} waveform"></canvas>
      </div>`;
    root.innerHTML = `
      <div class="player-label">
        <button class="play"></button>
        ${full ? `<h3>${label}</h3>${timer}` : ''}
      </div>
      <div class="plot">
        ${bands}
        ${full ? channel('L', 'left-channel', 'Passenger and background') +
          channel('R', 'right-channel', label + ' assistant') : '<canvas aria-hidden="true"></canvas>'}
        <div class="played"></div>
        <input type="range" min="0" max="${clip.duration}" step="0.01" value="0" aria-label="Seek ${label}">
      </div>
      ${full ? '<div class="actions"></div>' : timer}`;
    const play = root.querySelector('.play');
    const range = root.querySelector('input');
    const canvases = root.querySelectorAll('canvas');
    const duration = root.querySelector('.duration');
    const player = new window.D3Player(update, report, side);

    function repaint() {
      drawWave(canvases[0], player.waves[0]);
      if (full) drawWave(canvases[1], player.waves[side + 1]);
    }
    function update(tick) {
      const t = player.position;
      const running = player.playing || player.waiting;
      if (!tick) {
        play.innerHTML = icon(running ? 'pause' : 'play');
        play.title = (running ? 'Pause ' : 'Play ') + label;
        play.setAttribute('aria-label', play.title);
        play.setAttribute('aria-busy', player.waiting);
        root.classList.toggle('running', running);
        if (player.playing) $('#error').hidden = true;
      }
      root.style.setProperty('--position', percent(t, clip.duration));
      range.value = t;
      range.setAttribute('aria-valuetext', `${t.toFixed(1)} of ${clip.duration.toFixed(1)} seconds`);
      const text = full ? t.toFixed(2) + ' / ' + seconds(clip.duration) : (clip.duration - t).toFixed(1) + ' s';
      if (duration.textContent !== text) duration.textContent = text;
      if (full) followRide(player, running, t);
    }

    player.set(clip);
    repaint();
    new ResizeObserver(repaint).observe(root.querySelector('.plot'));
    play.onclick = () => player.toggle();
    range.oninput = () => player.seek(Number(range.value));
    return player;
  }

  const caption = $('#caption');
  const captionTime = $('#caption-time');
  const voiceCaption = $('#voice-caption');
  const hint = caption.textContent;
  const markers = $('#markers');
  const mix = $('#mix');
  let current = null;
  let lastPlayed = null;
  let highlighted = null;

  function setCaption(line, onset, input = '') {
    if (caption.textContent !== line) caption.textContent = line;
    if (voiceCaption.textContent !== input) voiceCaption.textContent = input;
    const time = onset === undefined ? '' : seconds(onset);
    if (captionTime.textContent !== time) {
      captionTime.hidden = !time;
      captionTime.textContent = time;
    }
  }

  function tag(parent, cls, t, label, html, preview, play) {
    const button = document.createElement('button');
    button.className = cls;
    button.style.left = percent(t, ride.duration);
    button.setAttribute('aria-label', label);
    button.innerHTML = html;
    button.onclick = play;
    button.onmouseenter = button.onfocus = () => {
      if (!current) setCaption(preview, t);
    };
    button.onmouseleave = button.onblur = () => {
      if (!current) setCaption(hint);
    };
    parent.append(button);
    return button;
  }

  // An input tag cues both systems. Each output tag belongs to one recording.
  const tracks = systems.map((name, side) => {
    const row = document.createElement('div');
    row.className = 'track-grid recording ' + (side ? 'with-d3' : 'baseline');
    $('#systems').append(row);
    const player = makePlayer(row, ride, name, side);
    const actions = row.querySelector('.actions');
    ride.events.forEach(event => {
      const responded = event.respond[side];
      const falseReply = responded && event.id !== 'interrupt';
      const text = falseReply ? 'False reply' : responded ? 'Responds' : 'Continues';
      // A reply has its own onset. Continuous speech is marked at the overlap.
      const t = responded ? event.replyStart : event.start;
      const details = responded ? `“${event.reply}”` : event.outcomes[side];
      const label = `${name}, ${event.name}. ${text} at ${seconds(t)}. ${details}`;
      tag(actions, 'action ' + (falseReply ? 'wrong' : 'correct'), t, label,
        `${icon(falseReply ? 'x' : 'check')}<span>${text}</span>` +
        (responded ? `<time>${seconds(t)}</time>` : ''), details, () => {
          player.seek(t);
          player.play();
        });
    });
    return player;
  });

  const compactNames = {ack: 'Mm-hm', side: 'Side talk', background: 'Ad', interrupt: 'Request'};
  for (const event of ride.events) {
    const {id, name, quote, start} = event;
    tag(markers, 'marker', start, `Play from ${seconds(start)}, ${name}, “${quote}”`,
      `<time>${seconds(start)}</time><span class="long">${name}</span><span class="compact">${compactNames[id]}</span>`,
      `${name} · “${quote}”`, () => {
        tracks.forEach(player => player.seek(start));
        (lastPlayed || tracks[0]).play();
      });
  }

  function highlight(index, side, onAction) {
    const key = `${index}-${side}-${onAction}`;
    if (highlighted === key) return;
    highlighted = key;
    for (const el of document.querySelectorAll('.tracks .active')) el.classList.remove('active');
    if (index < 0) return;
    markers.children[index].classList.add('active');
    if (onAction) $('#systems').children[side].querySelector('.actions').children[index].classList.add('active');
  }
  function followRide(player, running, t) {
    if (!running) {
      if (player === current) {
        current = null;
        setCaption(hint);
        highlight(-1);
      }
      return;
    }
    current = lastPlayed = player;
    const index = ride.events.findIndex((event, i) =>
      t >= event.start && t < (ride.events[i + 1]?.fromSec ?? ride.duration));
    const event = ride.events[index];
    const responded = event?.respond[player.side];
    highlight(index, player.side, event && (!responded || t >= event.replyStart));
    const speaking = event && t < event.end;
    const input = speaking ? `${event.name} · “${event.quote}”` : '';
    if (mix.value === 'input') {
      setCaption(input || '…', speaking ? event.start : undefined);
      return;
    }
    const cue = ride.captions[player.side].find(([from, to]) => t >= from && t < to);
    let line = '…';
    let onset;
    if (cue) {
      line = cue[2];
      onset = cue[0];
    } else if (responded && t >= event.cut && t < event.replyStart) {
      line = 'The assistant pauses.';
      onset = event.cut;
    }
    setCaption(line, onset, mix.value === 'both' ? input : '');
  }

  $('#speed').onchange = event => {
    tracks.forEach(player => player.setSpeed(Number(event.target.value)));
  };
  $('#loop').onclick = event => {
    const on = !tracks[0].loop;
    event.currentTarget.setAttribute('aria-pressed', on);
    tracks.forEach(player => player.setLoop(on));
  };
  mix.onchange = () => {
    $('#systems').dataset.listen = mix.value;
    for (const player of tracks) {
      player.muted = [mix.value === 'assistant', mix.value === 'input'];
      player.mix();
    }
  };

  const [speech] = states;
  const decision = accept => accept ? 'Accept' : 'Reject';
  $('#state-quote').textContent = '“' + speech.quote + '”';
  makePlayer($('#speech-player'), speech, 'the four digits');
  for (const mode of speech.modes) {
    const row = document.createElement('div');
    row.className = 'state-row';
    row.innerHTML = `<h3>${icon(mode.icon)}${mode.name}</h3>
      <strong class="${mode.accept ? 'accept' : 'reject'}">${decision(mode.accept)}</strong>
      <p>${mode.why}</p>`;
    $('#decisions').append(row);
  }

  function mark(text, changed) {
    return changed ? text.replace(changed, `<mark>${changed}</mark>`) : text;
  }
  function prediction(name, result, truth) {
    const correct = result === truth;
    return `<div class="prediction"><span>${name}</span>
      <strong class="${correct ? 'correct' : 'wrong'}">${icon(correct ? 'check' : 'x')}
        ${decision(result)}<span class="sr-only">${correct ? ', correct' : ', incorrect'}</span>
      </strong></div>`;
  }
  for (const sample of asr) {
    const example = document.createElement('article');
    const [missing, error] = sample.changed;
    example.innerHTML = `
      <div class="heading"><h3>${sample.name}</h3><span class="focus-time">0–${sample.focusEnd.toFixed(1)} s</span></div>
      <div class="short-player"></div>
      <div class="transcripts">
        <div><span>Reference</span><span lang="zh-Hans">${mark(sample.original, missing)}</span></div>
        <div><span>ASR</span><span lang="zh-Hans">${mark(sample.transcript, error)}</span></div>
      </div>
      <p>${sample.why}</p>
      <div class="predictions">
        ${prediction('Without ASR dropout', sample.withoutDropout, sample.groundTruth)}
        ${prediction('D3', sample.accept, sample.groundTruth)}
      </div>`;
    $('#asr-examples').append(example);
    makePlayer(example.querySelector('.short-player'), sample, sample.name);
  }

  const dialog = $('#figure-dialog');
  const zoom = $('#zoom-figure');
  const viewport = $('.image-viewport');
  const expanded = zoom.querySelector('img');
  function setZoom(large) {
    zoom.setAttribute('aria-pressed', large);
    zoom.setAttribute('aria-label', large ? 'Fit image to window' : 'Zoom in');
    $('#zoom-help').textContent = large ? 'Select the image to fit it to the window.' : 'Select the image to zoom in.';
  }
  document.querySelectorAll('[data-figure]').forEach(figure => {
    const img = figure.querySelector('img');
    const buttons = figure.matches('button') ? [figure] : figure.querySelectorAll('button');
    buttons.forEach(button => {
      button.setAttribute('aria-haspopup', 'dialog');
      button.onclick = () => {
        $('#diagram-title').textContent = figure.dataset.figure;
        expanded.src = img.src;
        expanded.alt = img.alt;
        setZoom(false);
        dialog.showModal();
        viewport.scrollTop = viewport.scrollLeft = 0;
      };
    });
  });
  $('#close-figure').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
  zoom.onclick = event => {
    const box = zoom.getBoundingClientRect();
    const x = event.detail ? (event.clientX - box.left) / box.width : 0.5;
    const y = event.detail ? (event.clientY - box.top) / box.height : 0.5;
    const large = zoom.getAttribute('aria-pressed') !== 'true';
    setZoom(large);
    viewport.scrollLeft = large ? zoom.offsetWidth * x - viewport.clientWidth / 2 : 0;
    viewport.scrollTop = large ? zoom.offsetHeight * y - viewport.clientHeight / 2 : 0;
  };

  const links = [...document.querySelectorAll('nav a')];
  function updateNavigation() {
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const section = bottom ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top <= 105).pop() || links[0];
    for (const a of links) {
      if (a === section) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateNavigation, {passive: true});
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
})();
