// A single global for classic scripts, also usable from Node without a DOM.
var DashboardFormat = {
  cr(n) {
    const a = Math.abs(n);
    if (a >= 1e7) return '₹' + (n / 1e7).toFixed(2) + ' Cr';
    if (a >= 1e5) return '₹' + (n / 1e5).toFixed(2) + ' L';
    if (a >= 1e3) return '₹' + (n / 1e3).toFixed(1) + 'K';
    return '₹' + Math.round(n);
  },
  tT(n) {
    return Math.round(n).toLocaleString('en-IN') + ' T';
  },
  monthLabel(month) {
    return month.slice(2);
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DashboardFormat;
}
