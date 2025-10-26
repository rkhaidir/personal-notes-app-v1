import { J, validateProps } from "../utils/validation";
import useInput from "../hooks/useInput";
import React from "react";
import LocaleContex from "../contexts/LocaleContext";

const registerInputPropsSchema = J.object({
  register: J.func().required(),
});

function RegisterInput(props) {
  const { register } = validateProps(
    registerInputPropsSchema,
    props,
    "RegisterInput"
  );
  const [name, onNameChange] = useInput("");
  const [email, onEmailChange] = useInput("");
  const [password, onPasswordChange] = useInput("");
  const [confirmPassword, onConfirmPasswordChange] = useInput("");
  const { locale } = React.useContext(LocaleContex);

  function onSubmitHandler() {
    if (password !== confirmPassword) {
      alert(
        locale === "id"
          ? "Password dan konfirmasi password tidak sama!"
          : "Password and confirm password do not match!"
      );
    }

    register({
      name,
      email,
      password,
    });
  }

  return (
    <div className="input-register">
      <label htmlFor="name">{locale === "id" ? "Nama" : "Name"}</label>
      <input type="text" id="name" value={name} onChange={onNameChange} />
      <label htmlFor="email">Email</label>
      <input type="text" id="email" value={email} onChange={onEmailChange} />
      <label htmlFor="password">Password</label>
      <input
        type="password"
        id="password"
        value={password}
        onChange={onPasswordChange}
      />
      <label htmlFor="confirmPassword">
        {locale === "id" ? "Konfirmasi password" : "Confirm Password"}
      </label>
      <input
        type="password"
        id="confirmPassword"
        value={confirmPassword}
        onChange={onConfirmPasswordChange}
      />
      <button type="button" onClick={onSubmitHandler}>
        Register
      </button>
    </div>
  );
}

export default RegisterInput;
