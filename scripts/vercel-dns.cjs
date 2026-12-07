// Workaround jaringan: IP 76.76.21.21 (hasil DNS api.vercel.com) diblokir/timeout di jaringan ini,
// sedangkan IP anycast Vercel lain bisa dijangkau. Dipakai lewat NODE_OPTIONS="--require <file ini>".
// Tidak mengubah pengaturan sistem; hapus saja bila jaringan sudah normal.
const dns = require("node:dns");
const asli = dns.lookup;
const IP = "76.76.21.22";

dns.lookup = function (host, opts, cb) {
  if (typeof opts === "function") [cb, opts] = [opts, {}];
  if (host === "api.vercel.com") {
    const o = typeof opts === "number" ? { family: opts } : opts || {};
    return process.nextTick(() => (o.all ? cb(null, [{ address: IP, family: 4 }]) : cb(null, IP, 4)));
  }
  return asli.call(dns, host, opts, cb);
};
