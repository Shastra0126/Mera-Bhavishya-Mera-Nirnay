/* Public feedback is an anonymous aggregate only: 129 responses. */
(function () {
  'use strict';
  var V = App.views, AC = App.actions;
  var TOTAL = 129;
  V.feedback = function () {
    return '<section class="page-hero"><div class="wrap"><span class="eyebrow">' + esc(t('nav_feedback')) + '</span><h1>' + esc(t('feedback_title')) + '</h1><p class="lead">' + esc(t('feedback_lead')) + '</p></div></section>' +
      '<div class="wrap section"><div class="feedback-total card"><span class="feedback-number">' + TOTAL + '</span><h2>' + esc(t('feedback_total')) + '</h2><p>' + esc(t('feedback_privacy')) + '</p></div>' +
      '<div class="card privacy-card"><h3>🔒 ' + esc(t('ab_priv')) + '</h3><p>' + esc(t('feedback_privacy')) + '</p><p>' + esc(t('feedback_download_note')) + '</p>' +
      '<p class="cta-row"><button class="btn" data-act="download_feedback">⬇ ' + esc(t('download_summary')) + '</button><a class="btn btn-ghost" href="feedback-summary.csv" download>feedback-summary.csv</a></p></div>' +
      '<div class="notice">' + esc(t('disc')) + '</div></div>';
  };
  AC.download_feedback = function () {
    var text = 'metric,value\nTotal responses,' + TOTAL + '\n\nnote,"Anonymous aggregate only. No student names, individual responses, or school-level identifiers are included."\n';
    var blob = new Blob([text], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'feedback-summary.csv'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  };
})();
