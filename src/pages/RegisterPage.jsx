import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../utils/network-data";
import RegisterInput from "../components/RegisterInput";
import LocaleContex from "../contexts/LocaleContext";

function RegisterPage() {
  const navigate = useNavigate();
  const { locale } = React.useContext(LocaleContex);

  async function onRegisterHandler(user) {
    const { error } = await register(user);

    if (!error) {
      navigate("/");
    }
  }

  return (
    <section className="register-page">
      <h2>
        {locale === "id"
          ? "Isi form untuk mendaftar"
          : "Fill the form to register"}
      </h2>
      <RegisterInput register={onRegisterHandler} />
      {locale === "id" ? (
        <p>
          Sudah punya akun? <Link to="/">Login</Link>
        </p>
      ) : (
        <p>
          Already have account? <Link to="/">Login</Link>
        </p>
      )}
    </section>
  );
}

export default RegisterPage;
