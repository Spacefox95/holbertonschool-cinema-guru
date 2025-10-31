import "./auth.css";
import Input from "../../components/general/Input";
import Button from "../../components/general/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faPlus, faKey } from "@fortawesome/free-solid-svg-icons";

export default function Register({
  username,
  password,
  setUsername,
  setPassword,
}) {
  return (
    <div className="auth-form-body">
      <h6>Create a new account</h6>
      <Input
        label="Username:"
        type="text"
        value={username}
        setValue={setUsername}
        className="auth-field"
        	icon={<FontAwesomeIcon icon={faUser} />}
      />

      <Input
        label="Password:"
        type="text"
        value={password}
        setValue={setPassword}
        className="auth-field"
        	icon={<FontAwesomeIcon icon={faKey} />}
      />

      <Button
        label="Sign Up"
        className="auth-submit"
        icon={<FontAwesomeIcon icon={faPlus} />}
      />
    </div>
  );
}
