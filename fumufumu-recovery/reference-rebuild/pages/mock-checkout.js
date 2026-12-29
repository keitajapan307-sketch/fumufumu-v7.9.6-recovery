/* MatchAuto Assistant — mock Stripe Checkout page. */
(function () {
  'use strict';

  var params = new URLSearchParams(location.search);
  var source = params.get('source') || 'unknown';
  var trial = params.get('trial') === '1';
  var returnUrl = params.get('returnUrl') || '';

  function send(msg) {
    return new Promise(function (resolve) {
      chrome.runtime.sendMessage(msg, function (res) { resolve(res || { ok: false, error: '応答がありません' }); });
    });
  }

  document.getElementById('coSource').textContent = source;
  document.getElementById('coReturn').textContent = returnUrl || '—';
  document.getElementById('coTrialBadge').textContent = trial ? '7日間無料トライアル' : '本日請求';
  document.getElementById('coTrialBadge').className = 'maa-badge' + (trial ? ' maa-badge--vip' : '');
  document.getElementById('coTrialLine').innerHTML = trial
    ? '<b style="color:#9fe3bd">7日間無料トライアル付き</b><br><span class="maa-tiny">trial_period_days: 7（初回のチェックアウトのため）</span>'
    : '<b style="color:#ffcf8b">本日請求 ¥1,188</b><br><span class="maa-tiny">trial_period_days: 0（過去にチェックアウト済みのため）</span>';

  document.getElementById('coPay').addEventListener('click', async function () {
    var btn = this;
    btn.disabled = true;
    btn.textContent = '処理中...';
    var r = await send({ type: 'billing/mockCheckoutComplete', trial: trial });
    if (!r.ok) {
      document.getElementById('coError').textContent = r.error || '決済を完了できませんでした';
      btn.disabled = false;
      btn.textContent = '申し込む';
      return;
    }
    document.getElementById('coForm').style.display = 'none';
    document.getElementById('coDone').style.display = 'block';
    document.getElementById('coPlan').textContent = (r.state && r.state.planName) || 'trial';
  });

  document.getElementById('coCancel').addEventListener('click', function () { window.close(); });
  document.getElementById('coClose').addEventListener('click', function () { window.close(); });
})();
