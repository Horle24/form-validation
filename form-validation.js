
        // Wait for the DOM to be fully loaded before executing JavaScript
        document.addEventListener('DOMContentLoaded', function() {
            
            // STEP 1: Get references to all DOM elements we need to work with
            const form = document.getElementById('registrationForm');
            const usernameInput = document.getElementById('username');
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const confirmPasswordInput = document.getElementById('confirmPassword');
            
            const usernameError = document.getElementById('usernameError');
            const emailError = document.getElementById('emailError');
            const passwordError = document.getElementById('passwordError');
            const confirmPasswordError = document.getElementById('confirmPasswordError');
            const passwordStrength = document.getElementById('passwordStrength');
            const successMessage = document.getElementById('successMessage');
            const formProgress = document.getElementById('formProgress');

            // STEP 2: Define validation functions for each input field

            // Username validation function
            function validateUsername() {
                // Get the trimmed value of the username input
                const username = usernameInput.value.trim();
                let isValid = true;
                
                // Clear any previous error message
                usernameError.textContent = '';
                // Remove any previous validation styling
                usernameInput.classList.remove('invalid', 'valid');

                // Check if username is empty
                if (username === '') {
                    usernameError.textContent = 'Username is required';
                    usernameInput.classList.add('invalid');
                    isValid = false;
                } 
                // Check if username is too short
                else if (username.length < 3) {
                    usernameError.textContent = 'Username must be at least 3 characters long';
                    usernameInput.classList.add('invalid');
                    isValid = false;
                }
                // Check if username contains only allowed characters (letters, numbers, underscores)
                else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
                    usernameError.textContent = 'Username can only contain letters, numbers, and underscores';
                    usernameInput.classList.add('invalid');
                    isValid = false;
                }
                // If all checks pass, mark as valid
                else {
                    usernameInput.classList.add('valid');
                }
                
                // Return whether the username is valid
                return isValid;
            }

            // Email validation function
            function validateEmail() {
                // Get the trimmed value of the email input
                const email = emailInput.value.trim();
                let isValid = true;
                
                // Clear any previous error message
                emailError.textContent = '';
                // Remove any previous validation styling
                emailInput.classList.remove('invalid', 'valid');

                // Check if email is empty
                if (email === '') {
                    emailError.textContent = 'Email is required';
                    emailInput.classList.add('invalid');
                    isValid = false;
                } 
                // Check if email matches the standard email format using regex
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    emailError.textContent = 'Please enter a valid email address';
                    emailInput.classList.add('invalid');
                    isValid = false;
                }
                // If all checks pass, mark as valid
                else {
                    emailInput.classList.add('valid');
                }
                
                // Return whether the email is valid
                return isValid;
            }

            // Password validation function
            function validatePassword() {
                // Get the value of the password input
                const password = passwordInput.value;
                let isValid = true;
                
                // Clear any previous error message
                passwordError.textContent = '';
                // Remove any previous validation styling
                passwordInput.classList.remove('invalid', 'valid');
                // Clear password strength indicator
                passwordStrength.textContent = '';

                // Check if password is empty
                if (password === '') {
                    passwordError.textContent = 'Password is required';
                    passwordInput.classList.add('invalid');
                    isValid = false;
                } 
                // Check if password is too short
                else if (password.length < 8) {
                    passwordError.textContent = 'Password must be at least 8 characters long';
                    passwordInput.classList.add('invalid');
                    isValid = false;
                }
                // Check if password contains at least one uppercase letter
                else if (!/(?=.*[A-Z])/.test(password)) {
                    passwordError.textContent = 'Password must contain at least one uppercase letter';
                    passwordInput.classList.add('invalid');
                    isValid = false;
                }
                // Check if password contains at least one number
                else if (!/(?=.*\d)/.test(password)) {
                    passwordError.textContent = 'Password must contain at least one number';
                    passwordInput.classList.add('invalid');
                    isValid = false;
                }
                // If all checks pass, mark as valid and show password strength
                else {
                    passwordInput.classList.add('valid');
                    // Show password strength indicator
                    showPasswordStrength(password);
                }
                
                // Return whether the password is valid
                return isValid;
            }

            // Function to evaluate and display password strength
            function showPasswordStrength(password) {
                let strength = 0;
                let feedback = '';
                let strengthClass = '';
                
                // Evaluate password strength based on various criteria
                if (password.length >= 8) strength++;
                if (/[A-Z]/.test(password)) strength++;
                if (/[a-z]/.test(password)) strength++;
                if (/\d/.test(password)) strength++;
                if (/[^A-Za-z0-9]/.test(password)) strength++;
                
                // Set feedback message and CSS class based on strength score
                if (strength < 3) {
                    feedback = 'Weak password';
                    strengthClass = 'strength-weak';
                } else if (strength < 5) {
                    feedback = 'Medium strength password';
                    strengthClass = 'strength-medium';
                } else {
                    feedback = 'Strong password';
                    strengthClass = 'strength-strong';
                }
                
                // Display the password strength feedback
                passwordStrength.textContent = feedback;
                passwordStrength.className = 'password-strength ' + strengthClass;
            }

            // Confirm password validation function
            function validateConfirmPassword() {
                // Get values of both password fields
                const password = passwordInput.value;
                const confirmPassword = confirmPasswordInput.value;
                let isValid = true;
                
                // Clear any previous error message
                confirmPasswordError.textContent = '';
                // Remove any previous validation styling
                confirmPasswordInput.classList.remove('invalid', 'valid');

                // Check if confirm password field is empty
                if (confirmPassword === '') {
                    confirmPasswordError.textContent = 'Please confirm your password';
                    confirmPasswordInput.classList.add('invalid');
                    isValid = false;
                } 
                // Check if passwords match
                else if (password !== confirmPassword) {
                    confirmPasswordError.textContent = 'Passwords do not match';
                    confirmPasswordInput.classList.add('invalid');
                    isValid = false;
                }
                // If all checks pass, mark as valid
                else {
                    confirmPasswordInput.classList.add('valid');
                }
                
                // Return whether the confirm password is valid
                return isValid;
            }

            // Function to update the form completion progress bar
            function updateProgressBar() {
                let completedFields = 0;
                const totalFields = 4; // username, email, password, confirmPassword
                
                // Check each field and count how many are valid
                if (usernameInput.classList.contains('valid')) completedFields++;
                if (emailInput.classList.contains('valid')) completedFields++;
                if (passwordInput.classList.contains('valid')) completedFields++;
                if (confirmPasswordInput.classList.contains('valid')) completedFields++;
                
                // Calculate percentage and update progress bar width
                const progressPercentage = (completedFields / totalFields) * 100;
                formProgress.style.width = progressPercentage + '%';
            }

            // STEP 3: Set up event listeners for real-time validation

            // Username validation events
            usernameInput.addEventListener('input', function() {
                validateUsername();
                updateProgressBar();
            });
            
            // Validate username when user leaves the field (on blur)
            usernameInput.addEventListener('blur', validateUsername);

            // Email validation events
            emailInput.addEventListener('input', function() {
                validateEmail();
                updateProgressBar();
            });
            
            // Validate email when user leaves the field (on blur)
            emailInput.addEventListener('blur', validateEmail);

            // Password validation events
            passwordInput.addEventListener('input', function() {
                validatePassword();
                // Also validate confirm password when password changes
                if (confirmPasswordInput.value !== '') {
                    validateConfirmPassword();
                }
                updateProgressBar();
            });
            
            // Validate password when user leaves the field (on blur)
            passwordInput.addEventListener('blur', validatePassword);

            // Confirm password validation events
            confirmPasswordInput.addEventListener('input', function() {
                validateConfirmPassword();
                updateProgressBar();
            });
            
            // Validate confirm password when user leaves the field (on blur)
            confirmPasswordInput.addEventListener('blur', validateConfirmPassword);

            // STEP 4: Handle form submission

            form.addEventListener('submit', function(event) {
                // Prevent the default form submission which would reload the page
                event.preventDefault();
                
                // Hide any previous success message
                successMessage.style.display = 'none';
                
                // Validate all fields and store results
                const isUsernameValid = validateUsername();
                const isEmailValid = validateEmail();
                const isPasswordValid = validatePassword();
                const isConfirmPasswordValid = validateConfirmPassword();
                
                // Update progress bar one final time
                updateProgressBar();
                
                // Check if all validations passed
                if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
                    // Form is valid - show success message
                    successMessage.textContent = 'Registration successful! Welcome, ' + usernameInput.value + '!';
                    successMessage.style.display = 'block';
                    
                    // In a real application, you would send data to server here
                    console.log('Form submitted successfully!');
                    console.log('Username:', usernameInput.value);
                    console.log('Email:', emailInput.value);
                    
                    // Reset the form after a short delay
                    setTimeout(function() {
                        form.reset();
                        
                        // Remove all validation classes
                        const inputs = form.querySelectorAll('input');
                        inputs.forEach(input => {
                            input.classList.remove('valid', 'invalid');
                        });
                        
                        // Clear all error messages
                        const errorElements = form.querySelectorAll('.error');
                        errorElements.forEach(error => {
                            error.textContent = '';
                        });
                        
                        // Clear password strength indicator
                        passwordStrength.textContent = '';
                        
                        // Reset progress bar
                        formProgress.style.width = '0%';
                        
                        // Hide success message
                        successMessage.style.display = 'none';
                    }, 3000);
                    
                } else {
                    // Form is invalid - focus on first invalid field
                    const firstInvalidInput = form.querySelector('.invalid');
                    if (firstInvalidInput) {
                        firstInvalidInput.focus();
                    }
                }
            });
        });
