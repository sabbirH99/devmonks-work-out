import "./SignUp.css";
import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";

function SignUp() {
    const { register } = useAuth();
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);

        const name = formData.get("name");
        const email = formData.get("email");
        const phone = formData.get("phone");
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        register(name, email, phone, password);
        navigate("/profile");
    }

    return (
        <main className="auth_page">
            <div className="auth_container">
                <h1>Create an account</h1>
                <p>Join Nova and start shopping.</p>

                <form onSubmit={handleSubmit}>
                    <div className="auth_field">
                        <label htmlFor="name">Full name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Your full name"
                        />
                    </div>

                    <div className="auth_field">
                        <label htmlFor="email">Email address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div className="auth_field">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            placeholder="Enter your phone number"
                        />
                    </div>

                    <div className="auth_field">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Create a password"
                        />
                    </div>

                    <div className="auth_field">
                        <label htmlFor="confirmPassword">Confirm password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                        />
                    </div>

                    <button type="submit">Create Account</button>
                </form>

                <p>
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </main>
    );
}

export default SignUp;