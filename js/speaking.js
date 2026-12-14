/* Speaking page: the booking request form and the Copy bio button.
   The form needs no server. It opens the visitor's email app with the details filled in,
   addressed to the form's data-to address. */
(function () {
  var form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var get = function (name, fallback) {
        var value = String(data.get(name) || '').trim();
        return value || fallback || '';
      };
      var lines = [
        'Name: ' + get('name'),
        'Email: ' + get('email'),
        'Institution or organization: ' + get('org'),
        'Planning: ' + get('format'),
        'Preferred dates: ' + get('dates', 'Not set yet'),
        'Audience: ' + get('audience', 'Not set yet'),
        '',
        get('message')
      ];
      var subject = 'Speaking request from ' + get('org');
      var to = form.getAttribute('data-to');
      window.location.href = 'mailto:' + to +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\r\n'));
      var status = document.getElementById('booking-status');
      if (status) status.hidden = false;
    });
  }

  var copy = document.getElementById('copy-bio');
  var bio = document.getElementById('bio-text');
  if (copy && bio && navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(bio.innerText.trim()).then(function () {
        copy.textContent = 'Copied';
        setTimeout(function () { copy.textContent = 'Copy bio'; }, 2000);
      });
    });
  }
})();
