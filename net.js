/* Peer-to-peer transport. The host screen is the hub; every phone connects to it.
   No backend, no accounts. Uses the public PeerJS broker purely for introductions —
   once connected, traffic is direct browser-to-browser.

   Host:   const h = Net.host({onMessage, onCount, onReady, onError});
           h.send(uid, obj) / h.broadcast(obj)
   Player: const p = Net.join(code, {onMessage, onOpen, onClose});
           p.send(obj)
*/

const Net = (() => {
  const PREFIX = 'jcpv1-';
  const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no I/O/0/1

  function randomCode(n = 4) {
    const a = new Uint32Array(n);
    crypto.getRandomValues(a);
    return Array.from(a, v => ALPHABET[v % ALPHABET.length]).join('');
  }

  function host(opts = {}) {
    const conns = new Map();   // uid -> DataConnection
    let peer = null;
    let code = null;
    let attempts = 0;

    function open(tryCode) {
      code = tryCode;
      peer = new Peer(PREFIX + code, { debug: 0 });

      peer.on('open', () => {
        attempts = 0;
        opts.onReady && opts.onReady(code);
      });

      // Every connection is its own device. A phone may CLAIM a stored id so it can
      // get its team back after a reconnect, but the claim is only a hint — it never
      // merges two live phones into one device, however they ended up with the same
      // stored id (shared profile, cloned browser, copied storage).
      let seq = 0;
      peer.on('connection', conn => {
        const key = 'd' + (++seq) + '-' + randomCode(6);
        let registered = false;

        conn.on('data', data => {
          if (!data || typeof data !== 'object') return;

          if (data.t === 'hello') {
            if (!registered) {
              registered = true;
              conns.set(key, conn);
              opts.onCount && opts.onCount(conns.size);
            }
            opts.onMessage && opts.onMessage(key, {
              t: 'hello',
              claim: typeof data.uid === 'string' ? data.uid.slice(0, 64) : null
            });
            return;
          }

          if (!registered) return;
          opts.onMessage && opts.onMessage(key, data);
        });

        conn.on('close', () => {
          if (conns.get(key) === conn) {
            conns.delete(key);
            opts.onCount && opts.onCount(conns.size);
            opts.onGone && opts.onGone(key);
          }
        });
        conn.on('error', () => {});
      });

      peer.on('error', err => {
        // Code already taken by a stale session — pick another and retry.
        if (err && err.type === 'unavailable-id' && attempts < 5) {
          attempts++;
          try { peer.destroy(); } catch (e) {}
          open(randomCode());
          return;
        }
        if (err && (err.type === 'peer-unavailable' || err.type === 'network')) return;
        opts.onError && opts.onError(err);
      });

      peer.on('disconnected', () => { try { peer.reconnect(); } catch (e) {} });
    }

    open(randomCode());

    return {
      get code() { return code; },
      get size() { return conns.size; },
      send(uid, obj) {
        const c = conns.get(uid);
        if (c && c.open) { try { c.send(obj); } catch (e) {} }
      },
      broadcast(obj) {
        for (const c of conns.values()) {
          if (c.open) { try { c.send(obj); } catch (e) {} }
        }
      }
    };
  }

  function join(code, opts = {}) {
    const uid = (() => {
      let v = null;
      try { v = localStorage.getItem('jcpv-uid'); } catch (e) {}
      if (!v) {
        v = randomCode(12);
        try { localStorage.setItem('jcpv-uid', v); } catch (e) {}
      }
      return v;
    })();

    const peer = new Peer({ debug: 0 });
    let conn = null;
    let closed = false;
    let backoff = 600;
    const queue = [];

    function connect() {
      if (closed) return;
      conn = peer.connect(PREFIX + code.toUpperCase(), { reliable: true });

      conn.on('open', () => {
        backoff = 600;
        conn.send({ t: 'hello', uid });
        while (queue.length) { try { conn.send(queue.shift()); } catch (e) {} }
        opts.onOpen && opts.onOpen();
      });
      conn.on('data', data => {
        if (data && typeof data === 'object') opts.onMessage && opts.onMessage(data);
      });
      conn.on('close', () => {
        opts.onClose && opts.onClose();
        retry();
      });
      conn.on('error', () => retry());
    }

    function retry() {
      if (closed) return;
      setTimeout(() => {
        if (closed) return;
        backoff = Math.min(backoff * 1.6, 5000);
        connect();
      }, backoff);
    }

    peer.on('open', connect);
    peer.on('error', err => {
      if (err && err.type === 'peer-unavailable') { opts.onNoHost && opts.onNoHost(); retry(); return; }
      retry();
    });
    peer.on('disconnected', () => { try { peer.reconnect(); } catch (e) {} });

    return {
      uid,
      send(obj) {
        if (conn && conn.open) { try { conn.send(obj); } catch (e) { queue.push(obj); } }
        else queue.push(obj);
      },
      close() { closed = true; try { peer.destroy(); } catch (e) {} }
    };
  }

  return { host, join, randomCode };
})();
