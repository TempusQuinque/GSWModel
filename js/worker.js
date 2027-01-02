'use strict';
const registry = {};
const factories = {};
self.defineModule = (name, factory) => {
  factories[name] = factory;
};
function requireModule(path) {
  const name = path.split('/').pop();
  if (!registry[name]) {
    const module = { exports: {} };
    registry[name] = module.exports;
    factories[name](module, module.exports, requireModule);
    registry[name] = module.exports;
  }
  return registry[name];
}
importScripts(
  'model/war-1941-42.js',
  'model/german-data.js',
  'model/german-economy.js',
  'model/soviet-regions.js',
  'model/rail-net.js',
  'model/railways.js',
  'model/war-1943-45.js',
  'summary.js'
);
const WAR = requireModule('war-1943-45.js'),
  SUM = self.EFSummary;

let eqRef = null;
function runAll(job, progress) {
  if (!job.opt.arms && !eqRef) eqRef = WAR.eqRef(200, {});
  const opt = Object.assign({ scenario: true }, job.opt.arms ? {} : { eqRef }, job.opt);
  const total = job.seeds.length * job.perSeed,
    runs = [];
  WAR.M.setRef();
  for (const seed of job.seeds)
    for (let i = 0; i < job.perSeed; i++) {
      runs.push(SUM.compact(WAR.runWar(opt, i, seed)));
      if (runs.length % 20 === 0 || runs.length === total) progress(runs.length, total);
    }
  return SUM.summarize(runs, { seeds: job.seeds, perSeed: job.perSeed, opt: job.opt, label: job.label });
}

let J = null,
  lead = null;
const reply = (id, f) => {
  try {
    f();
  } catch (err) {
    self.postMessage({ type: 'error', id, message: String((err && err.message) || err) });
  }
};
const take = (id, from, made) => {
  if (!J || J.id !== id) return;
  made.forEach((r, k) => {
    if (!J.runs[from + k]) {
      J.runs[from + k] = r;
      J.have++;
    }
  });
  sum();
};
const sum = () => {
  if (J.ask && J.have === J.runs.length) {
    const { id, runs, seeds, perSeed, opt, label } = J;
    J = null;
    reply(id, () =>
      self.postMessage({ type: 'result', id, result: SUM.summarize(runs, { seeds, perSeed, opt, label }) })
    );
  }
};
self.onmessage = e => {
  const m = e.data;
  if (m.type === 'helper') {
    m.port.onmessage = x => take(x.data.id, x.data.from, x.data.made);
    return;
  }
  if (m.type === 'lead') {
    lead = m.port;
    return;
  }
  if (m.type === 'job') {
    J = Object.assign({}, m, {
      runs: new Array(m.seeds.length * m.perSeed),
      have: 0,
      ask: false,
      o: Object.assign({ scenario: true }, m.opt)
    });
    reply(m.id, () => WAR.M.setRef());
    return;
  }
  if (m.type === 'do')
    return reply(m.id, () => {
      const made = [];
      for (let i = m.from; i < m.to; i++)
        made.push(SUM.compact(WAR.runWar(J.o, i % J.perSeed, J.seeds[Math.floor(i / J.perSeed)])));
      if (lead) lead.postMessage({ id: m.id, from: m.from, made });
      else take(m.id, m.from, made);
      self.postMessage({ type: 'did', id: m.id, from: m.from, to: m.to });
    });
  if (m.type === 'sum') {
    if (J && J.id === m.id) {
      J.ask = true;
      sum();
    }
    return;
  }
  reply(m.id, () => {
    const t0 = Date.now();
    self.postMessage({
      type: 'progress',
      id: m.id,
      done: 0,
      total: m.seeds.length * m.perSeed,
      stage: 'reference'
    });
    const result = runAll(m, (done, total) =>
      self.postMessage({ type: 'progress', id: m.id, done, total, stage: 'runs' })
    );
    self.postMessage({ type: 'result', id: m.id, result, ms: Date.now() - t0 });
  });
};
self.postMessage({ type: 'ready' });
