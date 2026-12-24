/* ---- mxflow: Matrix message flow diagram ---- */
(function () {
  if (window.MatrixFlow) { window.MatrixFlow.init(); return; }

  // Colours, per participant: a = Alice, b = Bob, c = Charlie.
  const INK = { a: '#a04444', b: '#3a8a3a', c: '#4a4aa0' };    // label text
  const STRONG = { a: '#e77', b: '#7e7', c: '#77e' };           // message outlines
  const MID = { a: '#faa', b: '#afa', c: '#aaf' };              // clients
  const PALE = { a: '#fdd', b: '#dfd', c: '#ddf' };             // wherever the history graph lives
  const NAME = { a: 'alice', b: 'bob', c: 'charlie' };
  const SENDER = { m1: 'a', m2: 'b', m3: 'c', m4: 'a' };
  // Where each message sits in a history graph, as a fraction of the graph's radius.
  const SLOT = { m1: [0, -0.56], m2: [-0.36, 0], m3: [0.36, 0], m4: [0, 0.56] };
  // Where each stored box sits inside a storage node, in pixels.
  const STORED = { m1: [-7, -7], m2: [7, -7], m3: [-7, 7], m4: [7, 7] };
  const ABC = ['a', 'b', 'c'];
  const host = s => 'matrix.' + NAME[s] + '.com';
  const user = s => '@' + NAME[s] + ':' + NAME[s] + '.com';

  // ---- Operations ----
  // Each returns { d: duration in ms, f(state, t, pos) } where t runs from 0 to 1.
  // f sets absolute values, so calling it with t = 1 gives the finished result
  // and any step can be reached by replaying the ones before it.
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const back = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
  const MOVE = 500;     // length of each transition, ms
  const GAP = 250;      // pause after each transition, ms
  const op = (d, f) => ({ d, f });

  // A message appears at a place.
  const tok = (k, msg, at) => op(MOVE, (s, t, P) => {
    const p = P(at);
    s.tok[k] = { msg, x: p[0], y: p[1], enc: 0, pop: t };
  });
  // The encryption ring closes around a message, or opens again.
  const enc = k => op(MOVE, (s, t) => { s.tok[k].enc = t; });
  const dec = k => op(MOVE, (s, t) => { s.tok[k].enc = 1 - t; s.tok[k].done = t === 1; });
  // A message travels from one place to another; e says whether it is encrypted.
  // With via, it follows a curve bent towards that place instead of a straight line.
  const go = (k, msg, from, to, e, via) => op(MOVE, (s, t, P) => {
    const a = P(from), b = P(to), u = ease(t);
    const c = via ? P(via) : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const at = i => (1 - u) * (1 - u) * a[i] + 2 * u * (1 - u) * c[i] + u * u * b[i];
    s.tok[k] = { msg, x: at(0), y: at(1), enc: e ? 1 : 0, pop: 1 };
  });
  // A message joins the history graph held by a node, linked to its parents.
  const dag = (holder, msg, parents, e) => op(MOVE, (s, t) => {
    (s.dag[holder] = s.dag[holder] || {})[msg] = { parents: parents || [], enc: e ? 1 : 0, a: t };
  });
  const drop = k => op(0, s => { delete s.tok[k]; });
  // One of a packet's outer wrappings ('env' or 'sph') goes on or comes off.
  const layer = (k, field, from, to) => op(MOVE, (s, t) => { s.tok[k][field] = from + (to - from) * t; });
  // A point u of the way (0 to 1) along a list of places. An entry [place, via] is reached along a curve
  // bent towards via. Returns [x, y, leg].
  function along(P, path, u, shape) {
    const n = path.length - 1, leg = Math.min(Math.floor(u * n), n - 1);
    const v = shape ? shape(u * n - leg) : u * n - leg;
    const at = e => P(Array.isArray(e) ? e[0] : e);
    const a = at(path[leg]), b = at(path[leg + 1]);
    const c = Array.isArray(path[leg + 1]) ? P(path[leg + 1][1]) : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const q = i => (1 - v) * (1 - v) * a[i] + 2 * v * (1 - v) * c[i] + v * v * b[i];
    return [q(0), q(1), leg];
  }
  // A packet crosses several nodes in one go. o.sph lists how many Sphinx layers it wears on each leg
  // (o.end on arrival); o.delay, a fraction of the phase, holds it back at the start.
  const route = (k, msg, path, o) => op(350 * (path.length - 1) + 250, (s, t, P) => {
    const wait = o.delay || 0, u = Math.max(0, (t - wait) / (1 - wait)), p = along(P, path, u, ease);
    s.tok[k] = { msg, x: p[0], y: p[1], enc: o.enc || 0, env: o.env || 0, sph: u >= 1 ? o.end || 0 : o.sph[p[2]], pop: 1 };
  });
  // A storage node keeps the box that token k carried: the token shrinks into its place in the store.
  const store = (node, msg, k) => op(MOVE, (s, t, P) => {
    const a = P(node), b = P(node + ':' + msg), u = ease(t);
    (s.box[node] = s.box[node] || {})[msg] = { a: u, read: 0 };
    if (t === 1) delete s.tok[k];
    else s.tok[k] = { msg, x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, enc: 1, pop: 1, scale: 1 - 0.52 * u, fade: 1 - u };
  });
  // The box has been read: it fades over this phase.
  const used = (node, msg) => op(MOVE, (s, t) => { s.box[node][msg].read = t; });
  // From the end of this phase, a client shows this message as the latest it has seen.
  const show = (node, msg) => op(0, (s, t) => { if (t === 1) s.seen[node] = msg; });
  // A delivered message stays put until the next step.
  const rest = k => op(0, s => { s.tok[k].done = true; });

  const others = x => ABC.filter(o => o !== x);
  const each = (x, f) => [].concat(...others(x).map(f));

  // ---- Scripts ----
  // A step is a list of phases, run in order; a phase is a list of operations, run together.

  // History graph in the homeserver (classic and neutrino): encrypt, then send, then add to the graph.
  function serverSend(m, parents) {
    const s = SENDER[m], c = s + '1';
    return [
      [tok(m, m, c), show(c, m)],
      [enc(m)],
      [go(m, m, c, s + ':' + m, 1)],
      [dag(s, m, parents, 1), drop(m)]
    ];
  }
  function serverRelay(m, parents) {
    const s = SENDER[m];
    return [
      each(s, o => [go(m + o, m, s + ':' + m, o + ':' + m, 1)]),
      each(s, o => [dag(o, m, parents, 1), drop(m + o)]),
      each(s, o => [go(m + o, m, o + ':' + m, o + '1', 1)]),
      each(s, o => [dec(m + o), show(o + '1', m)])
    ];
  }
  function serverStory() {
    const S = serverSend('m1'), R = serverRelay('m1');
    return [
      [], [S[0]], [S[1]], [S[2]], [S[3]], [R[0]], [R[1]], [R[2], R[3]],
      serverSend('m2', ['m1']), serverSend('m3', ['m1']),
      serverRelay('m2', ['m1']), serverRelay('m3', ['m1']),
      serverSend('m4', ['m2', 'm3']), serverRelay('m4', ['m2', 'm3'])
    ];
  }

  // History graph at the edge (the tachyon family): add to the graph, then encrypt, then send.
  //   o.dag   which node holds the graph: '1' is the client itself, '2' a helper process beside it
  //   o.peer  who can be reached directly over iroh, e.g. { a: 'b', b: 'a' }; everyone else goes via the queues
  function edgeStory(o) {
    const peer = o.peer || {}, H = s => s + o.dag, split = o.dag !== '1';
    const flat = lists => [].concat(...lists);
    const zip = lists => lists[0].map((_, i) => flat(lists.map(l => l[i])));

    // Returns four groups of phases: write, add to the graph, encrypt, leave.
    const send = (m, parents) => {
      const s = SENDER[m], h = H(s), slot = h + ':' + m, out = h + '.out';
      // encrypted once; the same ciphertext goes to the queue and, if there is one, the direct peer
      const leave = [go(m + 'x', m, out, s + '.q0', 1)];
      if (peer[s]) leave.push(go(m + 'p', m, out, H(peer[s]) + '.out', 1, 'iroh'));
      return [
        split ? [[tok(m, m, s + '1'), show(s + '1', m)], [go(m, m, s + '1', slot, 0)]] : [[tok(m, m, slot)]],
        [[dag(h, m, parents, 0), drop(m)]],
        [[go(m + 'x', m, slot, out, 0)], [enc(m + 'x')]],
        [leave]
      ];
    };
    // Token k has arrived: decrypt it, add it to the graph and, if the client is separate, show it there.
    const receive = (m, parents, k, to) => {
      const h = H(to), slot = h + ':' + m;
      return [
        [dec(k)],
        [go(k, m, h + '.out', slot, 0)],
        [dag(h, m, parents, 0), drop(k)]
      ].concat(split ? [[go(k, m, slot, to + '1', 0), rest(k), show(to + '1', m)]] : []);
    };
    const direct = (m, parents) => receive(m, parents, m + 'p', peer[SENDER[m]]);
    // Queue to queue, queue to device, then receive.
    const relay = (m, parents, to) => {
      const s = SENDER[m];
      to = to || others(s);
      return [
        to.map(t => go(m + t, m, s + '.q0', t + '.q1', 1)).concat(drop(m + 'x')),
        to.map(t => go(m + t, m, t + '.q1', H(t) + '.out', 1))
      ].concat(zip(to.map(t => receive(m, parents, m + t, t))));
    };

    const S = send('m1'), last = ['m2', 'm3'];
    if (!o.peer) {
      const R = relay('m1');
      return [
        [], S[0], S[1], S[2], S[3], [R[0]], [R[1]], R.slice(2),
        flat(send('m2', ['m1'])), flat(send('m3', ['m1'])),
        relay('m2', ['m1']), relay('m3', ['m1']),
        flat(send('m4', last)), relay('m4', last)
      ];
    }
    const Q = relay('m1', [], ['c']);
    return [
      [], S[0], S[1], S[2], S[3], direct('m1'), Q.slice(0, 2), Q.slice(2),
      flat(send('m2', ['m1'])).concat(direct('m2', ['m1'])), flat(send('m3', ['m1'])),
      relay('m2', ['m1'], ['c']), relay('m3', ['m1']),
      flat(send('m4', last)).concat(direct('m4', last)), relay('m4', last, ['c'])
    ];
  }
  const AB = { a: 'b', b: 'a' };   // Alice and Bob are online together

  // Portable Matrix: Alice is on atproto, Bob and Charlie on Matrix, all three running Tachyon.
  // Alice's side has no homeserver. Whoever sends writes a record in their own repo, on their own PDS,
  // in the reader's inbox space (atproto permissioned data); it stays there, and the reader fetches it
  // from the writer's PDS.
  //   pa  Alice's PDS      pb  the bridge's PDS      g  the bridge
  // To Matrix the bridge is the homeserver for Alice's domain, so the rest is ordinary federation.
  function atprotoStory() {
    const write = (m, parents) => {
      const c = SENDER[m] + '1', slot = c + ':' + m;
      return [[tok(m, m, slot)], [dag(c, m, parents, 0), drop(m)], [go(m + 'x', m, slot, c + '.out', 0)], [enc(m + 'x')]];
    };
    const receive = (k, m, c, parents) => [[dec(k)], [go(k, m, c + '.out', c + ':' + m, 0)], [dag(c, m, parents, 0), drop(k)]];
    // From Alice: into her repo, read by the bridge, on to both Matrix servers and their clients.
    const alice = (m, parents) => {
      const B = receive(m + 'b', m, 'b1', parents), C = receive(m + 'c', m, 'c1', parents);
      return [
        [go(m + 'x', m, 'a1.out', 'pa', 1)],
        [store('pa', m, m + 'x')],
        [go(m + 'x', m, 'pa:' + m, 'g', 1), used('pa', m)],
        [go(m + 'b', m, 'g', 'b.q0', 1), go(m + 'c', m, 'g', 'c.q0', 1), drop(m + 'x')],
        [go(m + 'b', m, 'b.q0', 'b1.out', 1), go(m + 'c', m, 'c.q0', 'c1.out', 1)],
        B[0].concat(C[0]), B[1].concat(C[1]), B[2].concat(C[2])
      ];
    };
    // From Bob or Charlie: to his own server, then to the other Matrix server and, through the bridge
    // and the bridge's repo, to Alice.
    const toServer = m => [[go(m + 'x', m, SENDER[m] + '1.out', SENDER[m] + '.q1', 1)]];
    const matrix = (m, parents) => {
      const s = SENDER[m], o = s === 'b' ? 'c' : 'b';
      const O = receive(m + o, m, o + '1', parents), A = receive(m + 'a', m, 'a1', parents);
      return [
        [go(m + o, m, s + '.q1', o + '.q0', 1), go(m + 'a', m, s + '.q1', 'g', 1), drop(m + 'x')],
        [go(m + o, m, o + '.q0', o + '1.out', 1), go(m + 'a', m, 'g', 'pb', 1)],
        O[0].concat([store('pb', m, m + 'a')]),
        O[1].concat([go(m + 'a', m, 'pb:' + m, 'a1.out', 1), used('pb', m)]),
        O[2].concat(A[0]), A[1], A[2]
      ];
    };
    const W = write('m1'), A = alice('m1'), last = ['m2', 'm3'];
    return [
      [], [W[0], W[1]], [W[2], W[3]], [A[0], A[1]], [A[2]], [A[3]], [A[4]], A.slice(5),
      write('m2', ['m1']).concat(toServer('m2')), write('m3', ['m1']).concat(toServer('m3')),
      matrix('m2', ['m1']), matrix('m3', ['m1']),
      write('m4', last).concat(alice('m4', last).slice(0, 3)), alice('m4', last).slice(3)
    ];
  }

  // Portable Matrix across three networks, all three clients running Tachyon, with the bridge (g) as hub:
  //   Alice, atproto: letters are records on the writer's PDS (pa hers, pb the bridge's), as above.
  //   Bob, ActivityPub: his app posts letters to his Mastodon server (b), which delivers them to the
  //     bridge's inbox; letters for him are kept in his mailbox on b, which his app reads.
  //   Charlie, Matrix: to-device messages through his homeserver's queue (c).
  function hubStory() {
    const zip = (...legs) => Array.from({ length: Math.max(...legs.map(l => l.length)) },
      (_, i) => [].concat(...legs.map(l => l[i] || [])));
    const write = (m, parents) => {
      const c = SENDER[m] + '1', slot = c + ':' + m;
      return [[tok(m, m, slot)], [dag(c, m, parents, 0), drop(m)], [go(m + 'x', m, slot, c + '.out', 0)], [enc(m + 'x')]];
    };
    const receive = (k, m, c, parents) => [[dec(k)], [go(k, m, c + '.out', c + ':' + m, 0)], [dag(c, m, parents, 0), drop(k)]];
    // From the sender's device to the bridge.
    const up = m => {
      const k = m + 'x';
      return {
        a: [[go(k, m, 'a1.out', 'pa', 1)], [store('pa', m, k)], [go(k, m, 'pa:' + m, 'g', 1), used('pa', m)]],
        b: [[go(k, m, 'b1.out', 'b', 1)], [go(k, m, 'b', 'g', 1)]],
        c: [[go(k, m, 'c1.out', 'c.q1', 1)], [go(k, m, 'c.q1', 'g', 1)]]
      }[SENDER[m]];
    };
    // From the bridge to one reader's device.
    const down = (m, to, parents) => {
      const k = m + to, held = { a: 'pb', b: 'b' }[to];
      const hops = held
        ? [[go(k, m, 'g', held, 1)], [store(held, m, k)], [go(k, m, held + ':' + m, to + '1.out', 1), used(held, m)]]
        : [[go(k, m, 'g', 'c.q0', 1)], [go(k, m, 'c.q0', 'c1.out', 1)]];
      return hops.concat(receive(k, m, to + '1', parents));
    };
    const fan = (m, parents) => {
      const legs = zip(...others(SENDER[m]).map(to => down(m, to, parents)));
      legs[0].push(drop(m + 'x'));
      return legs;
    };
    const W = write('m1'), U = up('m1'), F = fan('m1'), last = ['m2', 'm3'];
    return [
      [], [W[0], W[1]], [W[2], W[3]], [U[0], U[1]], [U[2]], [F[0], F[1]], [F[2]], F.slice(3),
      write('m2', ['m1']).concat([up('m2')[0]]), write('m3', ['m1']).concat([up('m3')[0]]),
      [up('m2')[1]].concat(fan('m2', ['m1'])), [up('m3')[1]].concat(fan('m3', ['m1'])),
      write('m4', last).concat(up('m4')), fan('m4', last)
    ];
  }

  // Tachyon over a Katzenpost mixnet. Tachyon (a1, b1, c1) keeps the graph and encrypts nothing;
  // the Katzenpost client daemon beside it (a2, b2, c2) does all the wrapping:
  //   enc  the Pigeonhole box, readable by the room's members
  //   env  an envelope only the storage replicas can open
  //   sph  Sphinx layers, one stripped at each hop
  // Packets go gateway, three mixes, courier; replies come back courier, three mixes, gateway.
  function mixnetStory() {
    const T = s => s + '1', K = s => s + '2';
    const OUT = ['gw', 'x1', 'x2', 'x3', 'co'], BACK = [['x1', 'up'], 'x2', 'x3', ['gw', 'dn']];
    const flat = lists => [].concat(...lists);
    const zip = lists => lists[0].map((_, i) => flat(lists.map(l => l[i])));

    // Tachyon adds the event to its graph and hands it to the daemon.
    const write = (m, parents) => {
      const s = SENDER[m], slot = T(s) + ':' + m;
      return [[tok(m, m, slot)], [dag(T(s), m, parents, 0), drop(m)], [go(m + 'x', m, slot, K(s), 0)]];
    };
    // The daemon boxes it, then adds the envelope and the Sphinx layers.
    const seal = m => [[enc(m + 'x')], [layer(m + 'x', 'env', 0, 1), layer(m + 'x', 'sph', 0, 5)]];
    // Through the mixnet to the courier, on to two replicas, which open the envelope and keep the box.
    const post = (m, delay) => [
      [route(m + 'x', m, [K(SENDER[m])].concat(OUT), { enc: 1, env: 1, sph: [5, 4, 3, 2, 1], delay })],
      [route(m + 'r1', m, ['co', 'r1'], { enc: 1, env: 1, sph: [0], delay }),
        route(m + 'r2', m, ['co', 'r2'], { enc: 1, env: 1, sph: [0], delay }), drop(m + 'x')],
      [layer(m + 'r1', 'env', 1, 0), layer(m + 'r2', 'env', 1, 0)],
      [store('r1', m, m + 'r1'), store('r2', m, m + 'r2')]
    ];
    // Reader r asks a replica for a box; the box comes back along the reply path.
    const ask = (r, i, replica) =>
      route('q' + r, 'q', [K(r)].concat(OUT, replica), { env: 1, sph: [5, 4, 3, 2, 1, 0], delay: i * 0.25 });
    const fetch = (m, r, i, replica) =>
      route(m + r, m, [replica, 'co'].concat(BACK, K(r)), { enc: 1, env: 1, sph: [0, 4, 3, 2, 1, 0], delay: i * 0.2 });
    // The daemon opens the box and hands the event to Tachyon, which adds it to its graph.
    const open = (m, r, parents) => [
      [layer(m + r, 'env', 1, 0), dec(m + r)],
      [go(m + r, m, K(r), T(r) + ':' + m, 0)],
      [dag(T(r), m, parents, 0), drop(m + r)]
    ];

    const W = write('m1'), S = seal('m1'), P = post('m1'), last = ['m2', 'm3'];
    return [
      [],
      [W[0], W[1]],
      [W[2]],
      [S[0]],
      [S[1]],
      [P[0]],
      P.slice(1),
      [[ask('b', 0, 'r1'), ask('c', 1, 'r2')]],
      [[drop('qb'), drop('qc'), fetch('m1', 'b', 0, 'r1'), fetch('m1', 'c', 1, 'r2')]],
      zip([open('m1', 'b'), open('m1', 'c')]),
      zip([write('m2', ['m1']), write('m3', ['m1'])]).concat(
        [flat(seal('m2')).concat(flat(seal('m3')))],
        zip([post('m2', 0), post('m3', 0.3)])),
      [[fetch('m2', 'a', 0, 'r1'), fetch('m3', 'a', 1, 'r2'), fetch('m3', 'b', 2, 'r1'), fetch('m2', 'c', 3, 'r2')]].concat(
        zip([open('m2', 'a', ['m1']), open('m3', 'a', ['m1']), open('m3', 'b', ['m1']), open('m2', 'c', ['m1'])])),
      write('m4', last).concat([flat(seal('m4'))], post('m4')),
      [[fetch('m4', 'b', 0, 'r1'), fetch('m4', 'c', 1, 'r2')]].concat(zip([open('m4', 'b', last), open('m4', 'c', last)]))
    ];
  }

  // ---- Drawing helpers for the parts that never move ----
  const disc = (p, r, fill, extra) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" ${extra || ''}/>`;
  const links = (n, pairs) => pairs.map(([a, b]) =>
    `<line class="mxflow-link" x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}"/>`).join('');
  const label = (x, y, s, text, anchor) =>
    `<text class="mxflow-label" x="${x}" y="${y}" fill="${INK[s]}" text-anchor="${anchor || 'middle'}">${text}</text>`;
  const MESH = [['a', 'b'], ['b', 'c'], ['a', 'c']];
  const LEAF = [['a', 'a1'], ['b', 'b1'], ['c', 'c1']];

  // Small grey annotation.
  const note = (x, y, text, anchor) =>
    `<text class="mxflow-note" x="${x}" y="${y}" text-anchor="${anchor || 'middle'}">${text}</text>`;
  // A caption with an arrow from `from` to `to`.
  function pointer(text, x, y, from, to) {
    const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
    const wing = d => [to[0] - 9 * Math.cos(a + d), to[1] - 9 * Math.sin(a + d)].map(v => v.toFixed(1));
    return note(x, y, text) +
      `<path d="M${from} L${to} M${wing(0.45)} L${to} L${wing(-0.45)}" fill="none" stroke="#555" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  // A server that is only a store-and-forward queue: a circle holding a two-slot box.
  const queueServer = (n, s, r) => disc(n[s], r, PALE[s]) +
    `<rect x="${n[s][0] - 32}" y="${n[s][1] - 17}" width="64" height="34" rx="7" fill="#fff" stroke="${STRONG[s]}" stroke-width="2"/>` +
    `<line x1="${n[s][0]}" y1="${n[s][1] - 17}" x2="${n[s][0]}" y2="${n[s][1] + 17}" stroke="${PALE[s]}" stroke-width="2"/>`;
  const irohLink = (n, P, from, to, x, y, text = 'iroh (mDNS)') =>
    `<path class="mxflow-link mxflow-direct" d="M${P(from)} Q${n.iroh} ${P(to)}"/>` +
    `<text class="mxflow-label" x="${x}" y="${y}" fill="#666" text-anchor="middle">${text}</text>`;

  // Clients holding the history graph, and queue servers.
  function tachyonDraw(n) {
    return links(n, MESH.concat(LEAF)) +
      ABC.map(s => disc(n[s + '1'], 62, PALE[s], `stroke="${MID[s]}" stroke-width="2"`) + queueServer(n, s, 46)).join('') +
      label(150, 142, 'a', user('a')) + label(610, 37, 'b', user('b')) + label(610, 247, 'c', user('c')) +
      label(310, 161, 'a', host('a')) + label(450, 104, 'b', host('b')) + label(450, 362, 'c', host('c')) +
      pointer('server-server to-device', 352, 128, [372, 134], [379, 181]) +
      pointer('client-server to-device', 238, 293, [238, 280], [238, 219]);
  }

  // ---- The variants ----
  // n holds the centre of each node: a, b, c are servers and a1, b1, c1 are clients.
  // R is the radius of the circle holding a history graph.
  const VARIANTS = {
    classic: {
      R: 50,
      n: { a: [270, 225], b: [480, 120], c: [480, 330], a1: [140, 225], b1: [610, 120], c1: [610, 330] },
      draw(n) {
        return links(n, MESH.concat(LEAF)) +
          ABC.map(s => disc(n[s], 50, PALE[s]) + disc(n[s + '1'], 20, MID[s], 'stroke="#ccc"')).join('') +
          label(270, 160, 'a', host('a')) + label(480, 55, 'b', host('b')) + label(480, 400, 'c', host('c')) +
          label(140, 264, 'a', user('a')) + label(610, 159, 'b', user('b')) + label(610, 369, 'c', user('c')) +
          pointer('server-server API', 350, 110, [356, 116], [372, 168]) +
          pointer('client-server API', 160, 150, [170, 156], [188, 221]);
      },
      stages: serverStory(),
      text: [
        'Three Matrix homeservers, each with one client connected. The clients are all in the same room, which is replicated across the three servers.',
        'Alice writes a message.',
        'Her client encrypts it, so that only the devices in the room can read it.',
        'The client sends the encrypted message to Alice\'s homeserver.',
        'Her homeserver adds it to its copy of the room\'s history, linking it to the most recent events in the graph, and signs it.',
        'The homeserver sends the signed event to the other servers in the room.',
        'Each server checks the signatures and Alice\'s permissions, then adds the event to its own graph.',
        'Bob\'s and Charlie\'s clients receive the message from their homeservers and decrypt it.',
        'Bob replies. His homeserver adds the reply to its graph, after message 1.',
        'Charlie replies at the same moment, racing with Bob. The three servers now hold different views of history, which Matrix is designed to handle.',
        'Bob\'s server relays his reply. Alice and Bob are in sync, but Charlie\'s history has forked: messages 2 and 3 both follow message 1.',
        'Charlie\'s server relays his reply too. All three servers hold the same history again, fork included.',
        'Alice sends another message. Her server links it to both 2 and 3, which merges the fork.',
        'The message is relayed, and every server converges on the same history.'
      ]
    },

    neutrino: {
      R: 42,
      n: { a: [290, 209], b: [472, 106], c: [472, 312], a1: [205, 209], b1: [557, 106], c1: [557, 312] },
      draw(n) {
        const device = { a: [260, 209], b: [502, 106], c: [502, 312] };
        const who = s => '@' + NAME[s] + ':' + NAME[s] + "_key's client";
        return ABC.map(s => disc(device[s], 86, PALE[s], `fill-opacity="0.35" stroke="${MID[s]}" stroke-width="2"`)).join('') +
          links(n, MESH).replace(/mxflow-link/g, 'mxflow-link mxflow-direct') + links(n, LEAF) +
          ABC.map(s => disc(n[s], 42, PALE[s]) + disc(n[s + '1'], 18, MID[s], 'stroke="#ccc"')).join('') +
          label(164, 214, 'a', who('a'), 'end') + note(164, 230, 'e.g. Element X Neutrino', 'end') + label(502, 14, 'b', who('b')) + label(502, 414, 'c', who('c')) +
          note(300, 70, 'server-server API between clients') +
          pointer('over e.g. BLE (Iroh)', 300, 85, [340, 91], [378, 152]) +
          pointer('client-server API', 200, 340, [212, 326], [233, 214]) +
          pointer('neutrino', 290, 340, [290, 326], [290, 255]);
      },
      stages: serverStory(),
      text: [
        'Three devices, each running its own homeserver alongside the client. They are all in the same room and talk to each other directly, peer to peer.',
        'Alice writes a message.',
        'Her client encrypts it, so that only the devices in the room can read it.',
        'The client sends the encrypted message to the homeserver on the same device.',
        'The homeserver adds it to its copy of the room\'s history, linking it to the most recent events in the graph, and signs it.',
        'The homeserver sends the signed event straight to the homeservers on Bob\'s and Charlie\'s devices.',
        'Each homeserver checks the signatures and Alice\'s permissions, then adds the event to its own graph.',
        'Bob\'s and Charlie\'s clients receive the message from their local homeservers and decrypt it.',
        'Bob replies. The homeserver on his device adds the reply to its graph, after message 1.',
        'Charlie replies at the same moment, racing with Bob. The three devices now hold different views of history, which Matrix is designed to handle.',
        'Bob\'s device relays his reply. Alice and Bob are in sync, but Charlie\'s history has forked: messages 2 and 3 both follow message 1.',
        'Charlie\'s device relays his reply too. All three devices hold the same history again, fork included.',
        'Alice sends another message. Her homeserver links it to both 2 and 3, which merges the fork.',
        'The message is relayed, and every device converges on the same history.'
      ]
    },

    tachyon: {
      R: 50,
      n: { a: [310, 215], b: [450, 158], c: [450, 300], a1: [150, 215], b1: [610, 110], c1: [610, 320] },
      draw: tachyonDraw,
      stages: edgeStory({ dag: '1' }),
      text: [
        'Three clients, each holding its own copy of the room\'s history. Each connects to a server that is only a store-and-forward queue.',
        'Alice writes a message.',
        'Her client adds it to its own graph, linking it to the most recent events, and signs it. Nothing is encrypted yet.',
        'The client then encrypts a copy of the event, ready to leave the device.',
        'The client sends the encrypted event to Alice\'s server as a to-device message. The server simply queues it.',
        'The queue relays the to-device message to the other servers. They cannot read it; they only pass it on.',
        'Each server delivers the to-device message to its client.',
        'Bob\'s and Charlie\'s clients decrypt the event, check its signatures and Alice\'s permissions, and add it to their own graphs.',
        'Bob replies. His client adds the reply to its graph, after message 1, then encrypts it and sends it to his server as a to-device message.',
        'Charlie replies at the same moment, racing with Bob. The three clients now hold different views of history, which Matrix is designed to handle.',
        'Bob\'s reply is relayed. Alice and Bob are in sync, but Charlie\'s history has forked: messages 2 and 3 both follow message 1.',
        'Charlie\'s reply is relayed too. All three clients hold the same history again, fork included.',
        'Alice sends another message. Her client links it to both 2 and 3, which merges the fork, then encrypts and sends it.',
        'The message is relayed, and every client converges on the same history.'
      ]
    },

    'tachyon-iroh': {
      R: 50,
      // iroh is not a node: it is the point the direct link between Alice and Bob bends towards
      n: { a: [310, 215], b: [450, 158], c: [450, 300], a1: [150, 215], b1: [610, 110], c1: [610, 320], iroh: [355, -40] },
      draw: (n, P) => irohLink(n, P, 'a1.out', 'b1.out', 368, 52) + tachyonDraw(n),
      stages: edgeStory({ dag: '1', peer: AB }),
      text: [
        'Three clients, each holding its own copy of the room\'s history. Alice and Bob are online at the same time, so their clients can also reach each other directly over iroh.',
        'Alice writes a message.',
        'Her client adds it to its own graph, linking it to the most recent events, and signs it. Nothing is encrypted yet.',
        'The client then encrypts the event, once, ready to leave the device.',
        'The same ciphertext goes two ways. Bob is online, so it travels straight to his client over iroh. It also goes to Alice\'s server as a to-device message, queued for Charlie.',
        'Bob\'s client decrypts the event, checks its signatures and Alice\'s permissions, and adds it to its own graph. No server was involved.',
        'Meanwhile the queue relays the to-device message to Charlie\'s server, which delivers it to his client.',
        'Charlie\'s client decrypts the event, checks it and adds it to its own graph.',
        'Bob replies. His client adds the reply to its graph, encrypts it and sends it straight to Alice. The same ciphertext waits in Bob\'s queue, as a to-device message for Charlie.',
        'Charlie replies at the same moment, racing with Bob. His reply can only go by store-and-forward, so it waits in his server\'s queue.',
        'Bob\'s reply reaches Charlie through the servers. Charlie\'s history has forked: messages 2 and 3 both follow message 1.',
        'Charlie\'s reply is relayed to Alice and Bob. All three clients hold the same history again, fork included.',
        'Alice sends another message, linked to both 2 and 3, which merges the fork. Bob receives it directly over iroh.',
        'Charlie receives it through the servers, and every client converges on the same history.'
      ]
    },

    pantachyon: {
      R: 42,
      out: 40,
      box: '0 0 760 450',
      // a2, b2, c2 are the pantachyon processes; a1, b1, c1 the clients beside them
      n: {
        a: [300, 225], b: [440, 150], c: [440, 300],
        a1: [50, 225], b1: [686, 120], c1: [686, 330],
        a2: [138, 225], b2: [598, 120], c2: [598, 330],
        iroh: [360, -30]
      },
      draw(n, P) {
        const device = { a: [112, 225], b: [624, 120], c: [624, 330] };
        const wires = MESH.concat(ABC.map(s => [s + '1', s + '2']), ABC.map(s => [s + '2', s]));
        return ABC.map(s => disc(device[s], 88, PALE[s], `fill-opacity="0.35" stroke="${MID[s]}" stroke-width="2"`)).join('') +
          irohLink(n, P, 'a2.out', 'b2.out', 364, 61, 'iroh (not hooked up yet)') +
          links(n, wires) +
          ABC.map(s => queueServer(n, s, 40) + disc(n[s + '2'], 54, PALE[s]) + disc(n[s + '1'], 18, MID[s], 'stroke="#ccc"')).join('') +
          label(126, 127, 'a', user('a')) + label(624, 22, 'b', user('b')) + label(624, 436, 'c', user('c')) +
          label(300, 177, 'a', host('a')) + label(440, 102, 'b', host('b')) + label(440, 356, 'c', host('c')) +
          pointer('client-server to-device', 250, 291, [241, 278], [229, 230]) + pointer('server-server to-device', 346, 128, [364, 134], [370, 182]) +
          pointer('normal Matrix client', 66, 104, [58, 110], [50, 204]) +
          pointer('client-server API', 62, 349, [68, 335], [76, 231]) +
          pointer('pantachyon', 172, 349, [166, 335], [150, 282]);
      },
      stages: edgeStory({ dag: '2', peer: AB }),
      text: [
        'On each device the client leaves the room\'s history and encryption to a separate process, pantachyon. Alice and Bob are both online, so their devices can also talk directly over iroh.',
        'Alice writes a message. Her client hands it, unencrypted, to pantachyon on the same device.',
        'Pantachyon adds it to its graph, linking it to the most recent events, and signs it. Nothing is encrypted yet.',
        'Pantachyon then encrypts the event, once, ready to leave the device.',
        'It sends the same ciphertext two ways as a to-device message: straight to Bob\'s pantachyon over iroh, and to Alice\'s server, which queues it for Charlie.',
        'Bob\'s pantachyon decrypts the event, checks it, adds it to its graph and passes the message to his client. No server was involved.',
        'Meanwhile the queue relays the to-device message to Charlie\'s server, which delivers it to his pantachyon.',
        'Charlie\'s pantachyon decrypts the event, checks it, adds it to its graph and passes the message to his client.',
        'Bob replies. His pantachyon adds the reply to its graph, encrypts it and sends it straight to Alice. The same ciphertext waits in Bob\'s queue for Charlie.',
        'Charlie replies at the same moment, racing with Bob. His reply can only go by store-and-forward, so it waits in his server\'s queue.',
        'Bob\'s reply reaches Charlie through the servers. Charlie\'s history has forked: messages 2 and 3 both follow message 1.',
        'Charlie\'s reply is relayed to Alice and Bob. All three devices hold the same history again, fork included.',
        'Alice sends another message, linked to both 2 and 3, which merges the fork. Bob receives it directly over iroh.',
        'Charlie receives it through the servers, and every device converges on the same history.'
      ]
    },

    'tachyon-katzenpost': {
      R: 42,
      box: '0 0 760 490',
      stores: ['r1', 'r2'],
      // a1.. are Tachyon clients, a2.. the Katzenpost client daemons beside them; gw is the gateway,
      // x1 to x3 the mix layers, co the courier, r1 and r2 storage replicas, da the directory authorities.
      // up and dn are the points the two reply arcs bend towards.
      n: {
        a1: [66, 90], b1: [66, 234], c1: [66, 378], a2: [162, 90], b2: [162, 234], c2: [162, 378],
        gw: [268, 234], x1: [356, 234], x2: [444, 234], x3: [532, 234], co: [620, 234],
        r1: [712, 180], r2: [712, 288], up: [488, 110], dn: [400, 358], da: [400, 436]
      },
      draw(n) {
        const device = s => `<rect x="12" y="${n[s + '1'][1] - 76}" width="184" height="132" rx="16" fill="${PALE[s]}" fill-opacity="0.35" stroke="${MID[s]}" stroke-width="2"/>`;
        const node = id => disc(n[id], 24, '#f2f2f5', 'stroke="#bbb" stroke-width="1.5"');
        const arc = (a, via, b) => `<path class="mxflow-link mxflow-return" d="M${n[a]} Q${n[via]} ${n[b]}"/>`;
        const wires = ABC.map(s => [s + '1', s + '2']).concat(ABC.map(s => [s + '2', 'gw']),
          [['gw', 'x1'], ['x1', 'x2'], ['x2', 'x3'], ['x3', 'co'], ['co', 'r1'], ['co', 'r2'], ['r1', 'r2']]);
        const key = (y, glyph, text) => glyph.replace('$', `cx="572" cy="${y - 4}"`) + `<text class="mxflow-note" x="586" y="${y}">${text}</text>`;
        return ABC.map(device).join('') +
          arc('co', 'up', 'x1') + arc('x3', 'dn', 'gw') + links(n, wires) +
          ABC.map(s => disc(n[s + '1'], 46, PALE[s]) + disc(n[s + '2'], 17, MID[s], 'stroke="#ccc"') +
            label(104, n[s + '1'][1] - 59, s, user(s))).join('') +
          ['gw', 'x1', 'x2', 'x3', 'co', 'r1', 'r2'].map(node).join('') +
          note(280, 200, 'gateway', 'start') + note(356, 202, 'mix') + note(444, 202, 'mix') + note(532, 202, 'mix') +
          note(620, 275, 'courier') + note(712, 148, 'replica') + note(712, 328, 'replica') +
          note(488, 162, 'replies') + note(400, 314, 'replies') +
          [-24, 0, 24].map(dx => disc([n.da[0] + dx, n.da[1]], 9, '#f2f2f5', 'stroke="#bbb" stroke-width="1.5"')).join('') +
          note(400, 462, 'directory authorities') + note(400, 477, 'publish the network map each epoch') +
          key(420, '<circle class="mxflow-ring" $ r="6" stroke-width="2"/>', 'box: room members only') +
          key(438, '<circle class="mxflow-ring-env" $ r="6"/>', 'envelope: replicas only') +
          key(456, '<circle class="mxflow-ring-sph" $ r="6"/>', 'Sphinx: one layer per hop') +
          key(474, '<circle class="mxflow-decoy" $ r="3.5"/>', 'decoy packet') +
          pointer('Katzenpost client daemon', 312, 50, [262, 56], [180, 83]);
      },
      // Cover traffic and directory fetches carry on whatever the story is doing.
      ambient(clock, P) {
        const loop = s => [s + '2', 'gw', 'x1', 'x2', 'x3', 'co', ['x1', 'up'], 'x2', 'x3', ['gw', 'dn'], s + '2'];
        const decoys = [[loop('a'), 11000, 0.1], [loop('b'), 11000, 0.45], [loop('c'), 11000, 0.8],
          [['x2', 'x3', 'co', ['x1', 'up'], 'x2'], 5200, 0.3]];   // the last is a mix's own loop
        let h = decoys.map(([path, period, offset]) => {
          const p = along(P, path, (clock / period + offset) % 1);
          return `<circle class="mxflow-decoy" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5"/>`;
        }).join('');
        const beat = (clock % 9000) / 1500, da = P('da');
        if (beat < 1) {
          h = ['gw', 'x1', 'x2', 'x3', 'co', 'r1', 'r2', 'a2', 'b2', 'c2'].map(id =>
            `<line class="mxflow-pki" x1="${da[0]}" y1="${da[1]}" x2="${P(id)[0]}" y2="${P(id)[1]}" opacity="${(0.7 * Math.sin(Math.PI * beat)).toFixed(2)}"/>`).join('') + h;
        }
        return h;
      },
      stages: mixnetStory(),
      text: [
        'Three Tachyon clients, each with its own copy of the room\'s history. In place of servers they share a Katzenpost mixnet, reached through a client daemon on each device. Amber dots are decoy packets, which never stop.',
        'Alice writes a message. Tachyon adds it to its graph, linking it to the most recent events, and signs it. Tachyon does not encrypt it.',
        'Tachyon hands the event to the Katzenpost client daemon on the same device.',
        'The daemon seals it in a Pigeonhole box: the next slot in Alice\'s stream, readable only by the room\'s members.',
        'It wraps the box in an envelope that only the storage replicas can open, then in five Sphinx layers, one for each hop.',
        'The packet takes the place of a decoy in the daemon\'s steady stream. The gateway and each mix strip one layer, delay it at random and pass it on, so none can link sender to destination.',
        'The courier strips the last Sphinx layer and passes the envelope to two storage replicas. They open it and keep the box, seeing only a box ID and ciphertext.',
        'Bob\'s and Charlie\'s daemons poll for the next box in Alice\'s stream. Their requests cross the mixnet looking like any other packet.',
        'A replica returns the box. It travels back through the mixes along a single-use reply path the reader supplied, so the replica never learns who asked.',
        'Each daemon opens the box and hands the event to Tachyon, which checks its signatures and Alice\'s permissions and adds it to its graph.',
        'Bob and Charlie reply at the same moment. Each daemon boxes the reply into its own stream and posts it through the mixnet. The three clients now hold different views of history.',
        'The daemons poll again and fetch what they are missing. All three clients hold the same history, including the fork: messages 2 and 3 both follow message 1.',
        'Alice sends another message, linked to both 2 and 3, which merges the fork. Her daemon boxes it and posts it.',
        'Bob and Charlie fetch it, and every client converges on the same history.'
      ]
    },

    'portable-atproto': {
      R: 50,
      box: '0 0 760 460',
      stores: ['pa', 'pb'],
      // a1 is Alice's app, pa her PDS, pb the bridge's PDS, g the bridge, plc the PLC directory;
      // b and c are Matrix servers, b1 and c1 Bob's and Charlie's clients.
      // a is not a node: it is the side of Alice's app that events leave from.
      // Alice's Matrix id is her DID's identifier as a user of the bridge's domain. (The SDK crate today
      // spells that domain plc.atproto.invalid, which only a dev rig can resolve.)
      n: {
        a1: [92, 235], a: [250, 235], plc: [250, 235], pa: [250, 140], pb: [250, 330], g: [400, 235],
        b: [540, 150], c: [540, 320], b1: [680, 110], c1: [680, 360]
      },
      draw(n) {
        const blue = 'stroke="#8fb0ea" stroke-width="1.5"';
        // the space on each PDS: a private box of letters
        const space = id => `<rect x="${n[id][0] - 18}" y="${n[id][1] - 18}" width="36" height="36" rx="7" fill="#fff" stroke="#5b86d6" stroke-width="1.5" stroke-dasharray="4 3"/>`;
        const lookup = to => `<line class="mxflow-pki" x1="${n.plc[0]}" y1="${n.plc[1]}" x2="${n[to][0]}" y2="${n[to][1]}"/>`;
        return links(n, [['a1', 'pa'], ['a1', 'pb'], ['pa', 'g'], ['pb', 'g'], ['g', 'b'], ['g', 'c'], ['b', 'c'], ['b', 'b1'], ['c', 'c1']]) +
          lookup('pa') + lookup('pb') + lookup('a1') +
          ABC.map(s => disc(n[s + '1'], 62, PALE[s], `stroke="${MID[s]}" stroke-width="2"`)).join('') +
          queueServer(n, 'b', 40) + queueServer(n, 'c', 40) +
          disc(n.pa, 38, '#e8f0fe', blue) + disc(n.pb, 38, '#e8f0fe', blue) + space('pa') + space('pb') +
          disc(n.plc, 14, '#e8f0fe', blue) +
          disc(n.g, 38, '#f2f2f5', 'stroke="#999" stroke-width="2"') +
          `<text class="mxflow-note" text-anchor="middle" transform="translate(178,175) rotate(-31)">ATproto XRPC</text>` +
          `<text class="mxflow-note" text-anchor="middle" transform="translate(185,283) rotate(31)">ATproto XRPC</text>` +
          `<text class="mxflow-note" text-anchor="middle" transform="translate(329,182) rotate(32.3)">ATproto XRPC</text>` +
          `<text class="mxflow-note" text-anchor="middle" transform="translate(323,299) rotate(-32.3)">ATproto XRPC</text>` +
          note(92, 316, 'Bluesky app with Tachyon') + label(92, 334, 'a', 'did:plc:a7ic…ynob') + label(92, 350, 'a', 'handle @alice.com') +
          note(250, 62, 'Alice\'s PDS, alice.com') + note(250, 77, 'her letters, in the bridge\'s inbox space') + note(250, 92, '(ATproto spaces: permissioned data)') +
          note(250, 386, 'the bridge\'s PDS') + note(250, 401, 'its letters, in Alice\'s inbox space') + note(250, 416, '(ATproto spaces: permissioned data)') +
          note(272, 232, 'PLC directory', 'start') + note(272, 247, 'resolves DIDs', 'start') +
          note(400, 186, 'bridge') + note(400, 289, 'homeserver for') + note(400, 303, 'bridge.example.com') +
          note(400, 321, 'where Alice is') + `<text class="mxflow-note" x="396" y="335" text-anchor="middle" style="fill:${INK.a}">@a7ic…ynob:bridge.example.com</text>` +
          label(540, 102, 'b', host('b')) + label(540, 377, 'c', host('c')) + label(680, 40, 'b', user('b')) + label(680, 440, 'c', user('c')) +
          note(680, 190, 'Tachyon Matrix client') +
          pointer('Matrix server-server to-device', 420, 128, [440, 134], [464, 191]) +
          pointer('Matrix client-server to-device', 640, 216, [610, 203], [600, 138]);
      },
      stages: atprotoStory(),
      text: [
        'Alice uses a Bluesky app with Tachyon built in. Her account is a DID; to Matrix she is a user of the bridge\'s domain, bridge.example.com. Bob and Charlie use Tachyon Matrix clients. The bridge only ever handles ciphertext.',
        'Alice writes a message. Tachyon, inside her app, adds it to its graph, linking it to the most recent events, and signs it. Nothing is encrypted yet.',
        'Tachyon then encrypts the event, ready to leave the device.',
        'There is no homeserver to send it to. The app writes the ciphertext as a letter on Alice\'s own PDS, in the bridge\'s inbox space: ATproto permissioned data, which only the bridge may read. The letter names Bob and Charlie.',
        'The bridge learns that its inbox space has a new letter and reads it from Alice\'s PDS. Once read, the letter is spent (faded out).',
        'To Matrix, the bridge is the homeserver for bridge.example.com. It sends the letter on as to-device messages over federation to Bob\'s and Charlie\'s servers.',
        'Each server delivers the to-device message to its client.',
        'Bob\'s and Charlie\'s clients decrypt the event, check its signatures and Alice\'s permissions, and add it to their own graphs.',
        'Bob replies. His client adds the reply to its graph, encrypts it and sends it to his server as a to-device message.',
        'Charlie replies at the same moment, racing with Bob. The three clients now hold different views of history.',
        'Bob\'s server relays his reply to Charlie\'s server and to the bridge. The bridge writes it as a letter on its own PDS, in Alice\'s inbox space, which only Alice may read. Her app fetches it from there.',
        'Charlie\'s reply takes the same two routes. All three clients hold the same history again, including the fork: messages 2 and 3 both follow message 1.',
        'Alice sends another message, linked to both 2 and 3, which merges the fork. It goes out through her PDS to the bridge.',
        'The bridge delivers it over federation, and every client converges on the same history.'
      ]
    },

    'portable-activitypub': {
      R: 50,
      box: '0 0 760 490',
      stores: ['pa', 'pb', 'b'],
      // As portable-atproto, but b is Bob's Mastodon server (holding his mailbox) and the bridge is the hub.
      n: {
        a1: [92, 250], a: [250, 250], plc: [250, 250], pa: [250, 155], pb: [250, 345], g: [400, 250],
        b: [540, 150], c: [540, 350], b1: [680, 112], c1: [680, 390]
      },
      draw(n) {
        const blue = 'stroke="#8fb0ea" stroke-width="1.5"';
        const box = (id, stroke) => `<rect x="${n[id][0] - 18}" y="${n[id][1] - 18}" width="36" height="36" rx="7" fill="#fff" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
        const lookup = to => `<line class="mxflow-pki" x1="${n.plc[0]}" y1="${n.plc[1]}" x2="${n[to][0]}" y2="${n[to][1]}"/>`;
        const on = (text, x, y, turn) => `<text class="mxflow-note" text-anchor="middle" transform="translate(${x},${y}) rotate(${turn})">${text}</text>`;
        const id = (x, y, s, text) => `<text class="mxflow-note" x="${x}" y="${y}" text-anchor="middle" style="fill:${INK[s]}">${text}</text>`;
        return links(n, [['a1', 'pa'], ['a1', 'pb'], ['pa', 'g'], ['pb', 'g'], ['g', 'b'], ['g', 'c'], ['b', 'b1'], ['c', 'c1']]) +
          lookup('pa') + lookup('pb') + lookup('a1') +
          ABC.map(s => disc(n[s + '1'], 62, PALE[s], `stroke="${MID[s]}" stroke-width="2"`)).join('') +
          disc(n.b, 40, PALE.b) + box('b', '#5fb85f') + queueServer(n, 'c', 40) +
          disc(n.pa, 38, '#e8f0fe', blue) + disc(n.pb, 38, '#e8f0fe', blue) + box('pa', '#5b86d6') + box('pb', '#5b86d6') +
          disc(n.plc, 14, '#e8f0fe', blue) +
          // more bridges behind this one: anyone can run one
          disc([n.g[0], n.g[1] - 14], 38, '#f7f7f9', 'stroke="#c4c4c8" stroke-width="1.5" stroke-dasharray="4 3"') +
          disc([n.g[0], n.g[1] - 7], 38, '#f7f7f9', 'stroke="#c4c4c8" stroke-width="1.5" stroke-dasharray="4 3"') +
          disc(n.g, 38, '#f2f2f5', 'stroke="#999" stroke-width="2"') +
          note(400, 150, 'one of any number of bridges,') + note(400, 164, 'each run by a different party') +
          on('ATproto XRPC', 178, 190, -31) + on('ATproto XRPC', 185, 298, 31) +
          on('ATproto XRPC', 329, 197, 32.3) + on('ATproto XRPC', 323, 314, -32.3) +
          on('ActivityPub', 465, 191, -35.5) +
          note(92, 331, 'Bluesky app with Tachyon') + label(92, 349, 'a', 'did:plc:a7ic…ynob') + label(92, 365, 'a', 'handle @alice.com') +
          note(250, 77, 'Alice\'s PDS, alice.com') + note(250, 92, 'her letters, in the bridge\'s inbox space') + note(250, 107, '(ATproto spaces: permissioned data)') +
          note(250, 401, 'the bridge\'s PDS') + note(250, 416, 'its letters, in Alice\'s inbox space') + note(250, 431, '(ATproto spaces: permissioned data)') +
          note(272, 247, 'PLC directory', 'start') + note(272, 262, 'resolves DIDs', 'start') +
          note(400, 304, 'homeserver for') + note(400, 318, 'bridge.example.com') +
          note(400, 336, 'where Alice is') + id(396, 350, 'a', '@a7ic…ynob:bridge.example.com') +
          note(400, 368, 'and Bob is') + id(396, 382, 'b', '@bob=bob.com:bridge.example.com') +
          note(540, 70, 'Bob\'s Mastodon server') + label(540, 86, 'b', 'bob.com') + note(540, 101, 'holds his mailbox of letters') +
          label(540, 407, 'c', host('c')) + label(680, 40, 'b', '@bob@bob.com') + label(680, 472, 'c', user('c')) +
          note(680, 192, 'Mastodon app with Tachyon') + note(680, 316, 'Tachyon Matrix client') +
          pointer('Mastodon API', 580, 222, [585, 208], [597, 143]) +
          pointer('Matrix server-server to-device', 532, 256, [505, 262], [478, 300]) +
          pointer('Matrix client-server to-device', 640, 290, [612, 296], [601, 359]);
      },
      stages: hubStory(),
      text: [
        'Three networks, one room. Alice is on ATproto (a Bluesky app), Bob on ActivityPub (a Mastodon app) and Charlie on Matrix; all three apps have Tachyon built in. A bridge sits between the networks and only ever handles ciphertext. Anyone can run one, and there can be many, so no single bridge controls the room.',
        'Alice writes a message. Tachyon, inside her app, adds it to its graph, linking it to the most recent events, and signs it. Nothing is encrypted yet.',
        'Tachyon then encrypts the event, ready to leave the device.',
        'The app writes the ciphertext as a letter on Alice\'s own PDS, in the bridge\'s inbox space: ATproto permissioned data, which only the bridge may read.',
        'The bridge learns that its inbox space has a new letter and reads it from Alice\'s PDS. Once read, the letter is spent (faded out).',
        'The bridge speaks each network\'s own protocol. To Bob it is an ActivityPub actor: it posts the letter to his inbox, and his Mastodon server files it in his mailbox. To Charlie it is a Matrix homeserver: it sends a to-device message over federation.',
        'Bob\'s app reads the letter from his mailbox over the Mastodon API. Charlie\'s server delivers the to-device message to his client.',
        'Bob\'s and Charlie\'s clients decrypt the event, check its signatures and Alice\'s permissions, and add it to their own graphs.',
        'Bob replies. His app adds the reply to its graph, encrypts it and posts it to his Mastodon server as a letter.',
        'Charlie replies at the same moment, racing with Bob. His client sends his reply to his homeserver as a to-device message. The three clients now hold different views of history.',
        'Bob\'s server delivers his letter to the bridge over ActivityPub. The bridge passes it to Charlie over Matrix federation, and writes it on its own PDS, in Alice\'s inbox space, for her app to fetch.',
        'Charlie\'s reply reaches the bridge over federation and goes on to Bob\'s mailbox and Alice\'s inbox space. All three clients hold the same history again, including the fork: messages 2 and 3 both follow message 1.',
        'Alice sends another message, linked to both 2 and 3, which merges the fork. It goes out through her PDS to the bridge.',
        'The bridge delivers it over ActivityPub and Matrix federation, and every client converges on the same history.'
      ]
    }
  };

  // Turns a place name into coordinates:
  //   'a1'      the centre of a node
  //   'a:m2'    message 2's slot in the history graph (or the box store) held by node a
  //   'a.q0'    the outgoing (q0) or incoming (q1) slot of server a's queue
  //   'a1.out'  inside node a1, near the edge facing its server: where events are encrypted and decrypted
  function pos(V, ref) {
    let m;
    if ((m = /^(\w+):(m\d)$/.exec(ref))) {
      const slot = V.stores && V.stores.includes(m[1]) ? STORED[m[2]] : SLOT[m[2]].map(v => v * V.R);
      return [V.n[m[1]][0] + slot[0], V.n[m[1]][1] + slot[1]];
    }
    if ((m = /^(\w)\.q(\d)$/.exec(ref))) {
      return [V.n[m[1]][0] + (m[2] === '0' ? -16 : 16), V.n[m[1]][1]];
    }
    if ((m = /^(\w)\d\.out$/.exec(ref))) {
      const c = V.n[ref.slice(0, 2)], s = V.n[m[1]], r = (V.out || 44) / Math.hypot(s[0] - c[0], s[1] - c[1]);
      return [c[0] + (s[0] - c[0]) * r, c[1] + (s[1] - c[1]) * r];
    }
    return V.n[ref];
  }

  // t.enc is the end-to-end encryption ring. A mixnet packet may also wear t.env (an envelope) and
  // t.sph Sphinx layers outside it. msg 'q' is a request, which carries no message.
  function token(t) {
    const e = t.enc || 0, ask = t.msg === 'q';
    let rings = '';
    if (e > 0) rings += `<circle class="mxflow-ring" r="${(12.5 + (1 - e) * 9).toFixed(1)}" opacity="${e.toFixed(2)}"/>`;
    if (t.env > 0) rings += `<circle class="mxflow-ring-env" r="16" opacity="${t.env.toFixed(2)}"/>`;
    for (let i = 0; i < (t.sph || 0); i++) {
      rings += `<circle class="mxflow-ring-sph" r="${(19 + 2.6 * i).toFixed(1)}" opacity="${Math.min(1, t.sph - i).toFixed(2)}"/>`;
    }
    const size = (t.pop < 1 ? back(t.pop) : 1) * (t.scale || 1);
    return `<g transform="translate(${t.x.toFixed(1)},${t.y.toFixed(1)}) scale(${size.toFixed(3)})"${t.fade < 1 ? ` opacity="${t.fade.toFixed(2)}"` : ''}>` + rings +
      `<circle class="mxflow-msg" r="7.5" stroke="${ask ? '#999' : STRONG[SENDER[t.msg]]}"/>` +
      `<text class="mxflow-num" dy="3.5">${ask ? '?' : t.msg[1]}</text></g>`;
  }

  const ICON = {
    prev: 'M3 2h2v12H3zM13 2v12L6 8z',
    next: 'M11 2h2v12h-2zM3 2l7 6-7 6z',
    play: 'M4 2l10 6-10 6z',
    pause: 'M3 2h4v12H3zM9 2h4v12H9z'
  };
  const icon = d => `<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;

  function mount(el) {
    if (el.dataset.ready) return;
    el.dataset.ready = '1';
    const V = VARIANTS[el.dataset.variant] || VARIANTS.classic;
    const N = V.stages.length;
    const P = ref => pos(V, ref);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.innerHTML =
      '<div class="mxflow-bar">' +
        '<p class="mxflow-legend" aria-live="polite"><span class="mxflow-count"></span><span class="mxflow-text"></span></p>' +
        '<div class="mxflow-nav">' +
          `<button type="button" data-act="prev" aria-label="Previous step">${icon(ICON.prev)}</button>` +
          '<button type="button" data-act="toggle"></button>' +
          `<button type="button" data-act="next" aria-label="Next step">${icon(ICON.next)}</button>` +
        '</div>' +
      '</div>' +
      `<svg class="mxflow-stage" viewBox="${V.box || '0 0 760 420'}" role="img" aria-label="Animated diagram of a message travelling through a Matrix room">` +
        `<g>${V.draw(V.n, P)}</g><g class="mxflow-live"></g>` +
      '</svg>';

    const live = el.querySelector('.mxflow-live');
    const count = el.querySelector('.mxflow-count');
    const text = el.querySelector('.mxflow-text');
    const toggle = el.querySelector('[data-act="toggle"]');

    let s;                    // { tok: in flight, dag: history graphs, box: stored boxes, seen: latest message per client }
    let i = 0;                // current step
    let ph = 0;               // current phase within the step
    let clock = 0;            // ms of animation time; only advances while on screen
    let t0 = 0, began = 0;    // clock time the phase and the step started
    let last = 0, raf = 0;
    let auto = !still && !el.dataset.step;

    const apply = (phase, t) => phase.forEach(o => o.f(s, t, P));
    const sweep = () => { for (const k in s.tok) if (s.tok[k].done) delete s.tok[k]; };

    // Jump to step n by replaying everything before it, then animate it (or not).
    function show(n, animate) {
      i = (n + N) % N;
      s = { tok: {}, dag: {}, box: {}, seen: {} };
      for (let j = 0; j < i; j++) { sweep(); V.stages[j].forEach(p => apply(p, 1)); }
      sweep();
      ph = 0;
      t0 = began = clock;
      if (!animate) { V.stages[i].forEach(p => apply(p, 1)); ph = V.stages[i].length; }
      count.textContent = (i + 1) + '/' + N;
      text.textContent = V.text[i];
      render();
    }

    function render() {
      let h = '';
      for (const holder in s.dag) {
        const d = s.dag[holder];
        for (const m in d) {
          const p = P(holder + ':' + m), a = d[m].a.toFixed(2);
          // the first message gets a stub leading back to earlier history
          const from = d[m].parents.length ? d[m].parents.map(q => P(holder + ':' + q)) : [[p[0], p[1] - 19]];
          from.forEach(q => { h += `<line class="mxflow-edge" x1="${q[0]}" y1="${q[1]}" x2="${p[0]}" y2="${p[1]}" opacity="${a}"/>`; });
        }
        for (const m in d) { const p = P(holder + ':' + m); h += token({ x: p[0], y: p[1], msg: m, enc: d[m].enc, pop: 1 }); }
      }
      // boxes kept by storage nodes: small, still encrypted
      for (const node in s.box) {
        for (const m in s.box[node]) {
          const p = P(node + ':' + m);
          const b = s.box[node][m];
          h += `<g opacity="${(b.a * (1 - 0.7 * b.read)).toFixed(2)}"><circle class="mxflow-ring" cx="${p[0]}" cy="${p[1]}" r="6" stroke-width="2"/>` +
            `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${STRONG[SENDER[m]]}"/></g>`;
        }
      }
      for (const node in s.seen) { const p = P(node); h += token({ x: p[0], y: p[1], msg: s.seen[node], pop: 1 }); }
      if (V.ambient) h += V.ambient(still ? 0 : clock, P);
      for (const k in s.tok) h += token(s.tok[k]);
      live.innerHTML = h;
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      clock += Math.min(now - last, 50);
      last = now;
      const phases = V.stages[i];
      if (ph < phases.length) {
        const d = Math.max(1, ...phases[ph].map(o => o.d));
        apply(phases[ph], Math.min((clock - t0) / d, 1));
        render();
        if (clock - t0 >= d + GAP) { ph++; t0 = clock; }
      } else {
        if (V.ambient && !still) render();    // background traffic keeps moving between steps
        // a step with nothing to animate (the opening one) still gets a beat; the last one lingers before looping
        const hold = Math.max(t0 - began, 2 * (MOVE + GAP)) + (i === N - 1 ? 1500 : 0);
        if (auto && clock - began >= hold) show(i + 1, true);
      }
    }

    function setAuto(on) {
      auto = on;
      toggle.innerHTML = icon(on ? ICON.pause : ICON.play);
      toggle.setAttribute('aria-label', on ? 'Pause' : 'Play');
    }

    el.querySelector('.mxflow-nav').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.act === 'toggle') {
        setAuto(!auto);
        if (auto && ph >= V.stages[i].length) show(i + 1, true);
      } else {
        setAuto(false);
        show(i + (b.dataset.act === 'next' ? 1 : -1), !still);
      }
    });

    setAuto(auto);
    show(el.dataset.step ? el.dataset.step - 1 : 0, false);

    // Only run while the diagram is on screen.
    const run = on => {
      cancelAnimationFrame(raf);
      if (on) { last = performance.now(); raf = requestAnimationFrame(frame); }
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => run(es[es.length - 1].isIntersecting), { threshold: 0.4 }).observe(el);
    } else {
      run(true);
    }
  }

  const init = root => (root || document).querySelectorAll('.mxflow[data-variant]').forEach(mount);
  window.MatrixFlow = { init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
  else init();
})();
