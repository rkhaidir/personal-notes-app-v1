import React from "react";
import { J, validateProps } from "../utils/validation";
import { login } from "../utils/network-data";
import LoginInput from "../components/LoginInput";
import { Link } from "react-router-dom";
import LocaleContex from "../contexts/LocaleContext";

const loginPagePropsSchema = J.object({
  loginSuccess: J.func().required(),
});

function LoginPage(props) {
  const { loginSuccess } = validateProps(
    loginPagePropsSchema,
    props,
    "LoginPage"
  );
  const { locale } = React.useContext(LocaleContex);

  async function onLoginHandler({ email, password }) {
    const { error, data } = await login({ email, password });

    if (!error) {
      loginSuccess(data);
    }
  }

  return (
    <section className="login-page">
      <h2>{locale === "id" ? "Silahkan Login" : "Please Login"}</h2>
      <LoginInput login={onLoginHandler} />
      {locale === "id" ? (
        <p>
          Belum punya akun? <Link to="/register">Daftar</Link>
        </p>
      ) : (
        <p>
          {"Don't have an account?"} <Link to="/register">Register</Link>
        </p>
      )}
    </section>
  );
}

export default LoginPage;
