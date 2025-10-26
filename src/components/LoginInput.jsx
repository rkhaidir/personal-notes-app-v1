import useInput from "../hooks/useInput";
import { J, validateProps } from "../utils/validation";

const loginInputPropsSchema = J.object({
  login: J.func().required(),
});

function LoginInput(props) {
  const { login } = validateProps(loginInputPropsSchema, props, "LoginInput");
  const [email, onEmailChange] = useInput("");
  const [password, onPasswordChange] = useInput("");

  function onSubmitHandler(event) {
    event.preventDefault();
    login({ email, password });
  }

  return (
    <form className="input-login" onSubmit={onSubmitHandler}>
      <label htmlFor="email">Email</label>
      <input type="email" id="email" value={email} onChange={onEmailChange} />
      <label htmlFor="password">Password</label>
      <input
        type="password"
        id="password"
        value={password}
        onChange={onPasswordChange}
      />
      <button type="submit">Login</button>
    </form>
  );
}

export default LoginInput;
