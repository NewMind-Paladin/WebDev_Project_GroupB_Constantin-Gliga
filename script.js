function validateForm() {
	const firstName = document.getElementById('first-name').value;
	const lastName = document.getElementById('last-name').value;
	const email = document.getElementById('email').value;
	const message = document.getElementById('message').value;

	if (firstName == '') {
		alert('Please enter your first name.');
		document.getElementById('first-name').focus();
		return false;
	}

	if (lastName == '') {
		alert('Please enter your last name.');
		document.getElementById('last-name').focus();
		return false;
	}

	if (email == '') {
		alert('Please enter your email.');
		document.getElementById('email').focus();
		return false;
	}

	if (email.indexOf('@') == -1) {
		alert('Please enter a valid email.');
		document.getElementById('email').focus();
		return false;
	}

	if (message == '') {
		alert('Please enter a message.');
		document.getElementById('message').focus();
		return false;
	}

	alert('Thank you! Your message has been sent.');
	document.getElementById('contact-form').reset();
	return false;
}
