function validateForm() {
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const errorMsg = document.getElementById("errorMsg");

  // Clear previous error
  errorMsg.textContent = "";

  // ✅ Check empty fields
  if (!username || !email || !phone || !password || !confirmPassword) {
    errorMsg.textContent = "All fields are required.";
    return false;
  }

  // ✅ Validate email with regex
  const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z]{3,}\.[A-Za-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    errorMsg.textContent = "Enter a valid email address (e.g., user@abc.com).";
    return false;
  }

  // ✅ Validate phone number
  const phonePattern = /^[0-9]{10}$/;
  if (!phonePattern.test(phone)) {
    errorMsg.textContent = "Phone number must be 10 digits and numeric.";
    return false;
  }

  // ✅ Validate password strength
  const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[&$#@])[A-Za-z\d&$#@]{7,}$/;
  if (!passwordPattern.test(password)) {
    errorMsg.textContent =
      "Password must be ≥7 chars, include 1 uppercase, 1 digit & 1 special char (&,$,#,@).";
    return false;
  }

  // ✅ Match passwords
  if (password !== confirmPassword) {
    errorMsg.textContent = "Passwords do not match.";
    return false;
  }

  // ✅ Success message
  alert("✅ Registration Successful!");
  document.getElementById("registrationForm").reset();
  return false; // prevent page reload
}
