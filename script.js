function showError(field, message) {
	let error = document.getElementById(field.id + '-error');

	if (error === null) {
		error = document.createElement('small');
		error.id = field.id + '-error';
		error.className = 'validation-message';
		field.insertAdjacentElement('afterend', error);
	}

	error.textContent = message;
	field.classList.add('invalid');
}

function clearError(field) {
	const error = document.getElementById(field.id + '-error');

	if (error !== null) {
		error.remove();
	}

	field.classList.remove('invalid');
}

function checkField(field) {
	const value = field.value.trim();

	if (value === '') {
		showError(field, 'This field is required.');
		return false;
	}

	if (field.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
		showError(field, 'Please enter a valid email address.');
		return false;
	}

	if (field.id === 'telephone') {
		const phoneDigits = value.replace(/\D/g, '');

		if (!/^\+?[0-9\s()-]{7,20}$/.test(value) || phoneDigits.length < 7) {
			showError(field, 'Please enter a valid phone number.');
			return false;
		}
	}

	if (field.id === 'message' && value.length < 10) {
		showError(field, 'Your message must contain at least 10 characters.');
		return false;
	}

	clearError(field);
	return true;
}

function validateForm() {
	const fields = document.querySelectorAll('.contact-form input, .contact-form textarea');
	let formIsValid = true;

	fields.forEach((field) => {
		if (!checkField(field)) {
			formIsValid = false;
		}
	});

	if (!formIsValid) {
		document.querySelector('.invalid').focus();
		return false;
	}

	document.querySelector('.contact-form form').reset();
	fields.forEach(clearError);
	return false;
}

document.addEventListener('DOMContentLoaded', () => {
	const fields = document.querySelectorAll('.contact-form input, .contact-form textarea');

	fields.forEach((field) => {
		field.addEventListener('input', () => {
			if (field.classList.contains('invalid')) {
				checkField(field);
			}
		});
	});
});
