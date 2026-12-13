/* Saf hesap çekirdeği: tarayıcıda window.CalcCore, Node testlerinde module.exports. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CalcCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function num(x) { var n = Number(x); return isFinite(n) ? n : 0; }
  function legalEk(hs) {
    if (hs === 'hdpe') return 200;      // HDPE compound (3901.20)
    if (hs === 'ldpe') return 120;      // LDPE/LLDPE compound (3901.10)
    if (hs === 'flat') return 0;        // düz/virgin/çapak senaryosu
    return null;                        // elle senaryo
  }
  function convertBuy(value, from, to, tomanPerUsd) {
    var v = num(value), r = num(tomanPerUsd);
    if (from === to) return v;
    if (!(r > 0)) return null;
    if (from === 'usd' && to === 'tmn') return v * r / 1000;
    if (from === 'tmn' && to === 'usd') return v * 1000 / r;
    return null;
  }
  function dateOnly(s) {
    if (!s) return null;
    var m = String(s).match(/(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  }
  function surveillance(o) {
    o = o || {};
    var cif = num(o.cif), threshold = num(o.threshold);
    var dutyRate = num(o.dutyRate), vatRate = num(o.vatRate);
    var today = dateOnly(o.today) || new Date();
    today = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
    var expiry = dateOnly(o.expiry);
    var expired = !!(o.hasDoc && expiry && expiry < today);
    var validDoc = !!(o.hasDoc && !expired);
    var diff = threshold > 0 ? Math.max(0, threshold - cif) : 0;
    var dutyPart = validDoc ? 0 : diff * dutyRate;
    var vatPart = validDoc ? 0 : (diff + dutyPart) * vatRate;
    return {
      validDoc: validDoc, expired: expired, diff: diff,
      dutyPart: dutyPart, vatPart: vatPart,
      costPerInputTon: dutyPart + vatPart
    };
  }
  function recipeOutput(goodTons, kgPerProductTon, usdPerProductTon) {
    var good = Math.max(0, num(goodTons));
    var kg = Math.max(0, num(kgPerProductTon));
    if (kg >= 1000) return { valid: false, out: 0, additiveTons: 0, additiveCost: 0 };
    var out = good / (1 - kg / 1000);
    return {
      valid: true, out: out,
      additiveTons: out * kg / 1000,
      additiveCost: out * num(usdPerProductTon)
    };
  }
  function tomanKgToUsdTon(tomanKg, tomanPerUsd) {
    var r = num(tomanPerUsd);
    return r > 0 ? num(tomanKg) * 1000 / r : null;
  }
  function ageDays(dateText, now) {
    var d = dateOnly(dateText);
    if (!d) return null;
    var n = now ? new Date(now) : new Date();
    var nd = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()));
    return Math.round((nd - d) / 86400000);
  }
  function arbitrageTons(inputTons, firePct) {
    var input = Math.max(0, num(inputTons));
    var fire = Math.min(95, Math.max(0, num(firePct))) / 100;
    return { input: input, fire: fire, output: input * (1 - fire) };
  }
  return {
    legalEk: legalEk, convertBuy: convertBuy, surveillance: surveillance,
    recipeOutput: recipeOutput, tomanKgToUsdTon: tomanKgToUsdTon,
    ageDays: ageDays, arbitrageTons: arbitrageTons
  };
});
