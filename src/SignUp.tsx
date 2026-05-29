import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../frebase.config";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function getSignIn() {
        createUserWithEmailAndPassword(auth, email, password)
            .then(() => {
                navigate("/sign-in");
            })
            .catch((err) => {
                alert(err);
            });
    }

    return (
        <div className="d-flex justify-content-center">
            <div className="w-25 border rounded p-2 mt-5">
                <h4>Sign Up</h4>

                <input
                    placeholder="Name"
                    className="form-control mb-2"
                    type="text"
                />

                <input
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email"
                    className="form-control mb-2"
                    type="email"
                />

                <input
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="password"
                    className="form-control mb-2"
                    type="password"
                />

                <button
                    onClick={getSignIn}
                    className="btn btn-dark d-block mx-auto w-75 mb-2"
                >
                    Sign Up
                </button>
            </div>
        </div>
    );
};

export default SignUp;