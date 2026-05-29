
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../frebase.config";

const SignIn = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function getSignIn() {
        signInWithEmailAndPassword(auth, email, password)
            .then(() => {
                navigate("/");
            })
            .catch((err) => {
                alert(err);
            });
    }

    return (
        <div className="d-flex justify-content-center">
            <div className="w-25 border rounded p-2 mt-5">
                <h4>Sign In</h4>

                <input
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-control mb-2"
                    type="text"
                />

                <input
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control mb-2"
                    type="text"
                />

                <button
                    onClick={getSignIn}
                    className="btn btn-dark d-block mx-auto w-75 mb-2"
                >
                    Sign In
                </button>

                <hr />

                <Link
                    className="btn btn-primary w-100 mt-2"
                    to={"/sign-up"}
                >
                    if you don't have a account click here ...
                </Link>
            </div>
        </div>
    );
};

export default SignIn;