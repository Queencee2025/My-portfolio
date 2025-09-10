// Contact form submission handler with local storage
document.addEventListener('DOMContentLoaded', function() {
	const form = document.getElementById('contact-form');
	if (form) {
		form.addEventListener('submit', function(e) {
			e.preventDefault();
			const name = form.elements['name'].value;
			const email = form.elements['email'].value;
			const message = form.elements['message'].value;
			// Save to local storage
			let submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
			submissions.push({ name, email, message, date: new Date().toISOString() });
			localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
			alert('Thank you for reaching out! Your message has been sent.');
			form.reset();
		});
	}

	// Responsive navigation menu
	const nav = document.querySelector('nav');
	const navLinks = document.querySelector('.nav-links');
	// Create hamburger icon
	const hamburger = document.createElement('div');
	hamburger.className = 'hamburger';
	hamburger.innerHTML = '<span></span><span></span><span></span>';
	nav.appendChild(hamburger);

	hamburger.addEventListener('click', function() {
		navLinks.classList.toggle('nav-active');
		hamburger.classList.toggle('is-active');
	});
	// Hide nav links on link click (mobile)
	navLinks.querySelectorAll('a').forEach(function(link) {
		link.addEventListener('click', function() {
			if (window.innerWidth <= 700) {
				navLinks.classList.remove('nav-active');
				hamburger.classList.remove('is-active');
			}
		});
	});
});
