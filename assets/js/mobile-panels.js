/*
 * Phone panel switching (added 2026-12-01).
 * On phones (up to 736px wide, or up to 500px tall, i.e. a phone in landscape), the top menu shows one panel at a time,
 * like the desktop layout. The hiding class only has an effect inside the
 * phone media query in main.css, so the desktop behaviour is untouched.
 */
(function () {
	var mq = window.matchMedia('(max-width: 736px), (max-height: 500px)');

	function panels() {
		return Array.prototype.slice.call(document.querySelectorAll('#main > .panel'));
	}

	function ids() {
		return panels().map(function (p) { return p.id; });
	}

	function show(id, scroll) {
		var all = ids();
		if (all.indexOf(id) < 0) id = all[0];
		panels().forEach(function (p) {
			p.classList.toggle('m-hidden', p.id !== id);
		});
		Array.prototype.slice.call(document.querySelectorAll('#nav a[href^="#"]')).forEach(function (a) {
			a.classList.toggle('active', a.getAttribute('href') === '#' + id);
		});
		if (scroll) window.scrollTo(0, 0);
	}

	function fromHash() {
		return window.location.hash.substring(1) || ids()[0];
	}

	// One listener on the document, in the capture phase, so it works even if
	// the template rebuilds the menu after this script has run.
	document.addEventListener('click', function (e) {
		if (!mq.matches) return;
		var a = e.target.closest && e.target.closest('a[href^="#"]');
		if (!a) return;
		var id = a.getAttribute('href').substring(1);
		if (ids().indexOf(id) < 0) return;
		e.preventDefault();
		e.stopPropagation();
		show(id, true);
		try { history.replaceState(null, '', '#' + id); } catch (err) {}
	}, true);

	window.addEventListener('hashchange', function () {
		if (mq.matches) show(fromHash(), true);
	});

	// Only take over on phones; the desktop script manages the menu otherwise.
	function onChange() {
		if (mq.matches) show(fromHash(), false);
	}
	if (mq.addEventListener) mq.addEventListener('change', onChange);
	else if (mq.addListener) mq.addListener(onChange);
	onChange();
	window.addEventListener('load', onChange);
})();
