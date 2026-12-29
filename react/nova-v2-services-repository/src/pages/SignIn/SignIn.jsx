import "./SignIn.css";
import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";

function SignIn() {
    const { login } = useAuth();
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);

        const success = login(
            formData.get("email"),
            formData.get("password")
        );

        if (success) {
            navigate("/profile");
        } else {
            alert("Invalid email or password.");
        }
    }

    return (
        <main className="auth_page">
            <div className="auth_container">
                <h1>Welcome back</h1>
                <p>Sign in to your Nova account.</p>

                <form onSubmit={handleSubmit}>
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
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                        />
                    </div>

                    <button type="submit">Sign In</button>
                </form>

                <p>
                    Don&apos;t have an account? <Link to="/register">Sign up</Link>
                </p>
            </div>
        </main>
    );
}

export default SignIn;
