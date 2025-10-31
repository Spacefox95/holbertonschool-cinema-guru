import './auth.css'
import Input from '../../components/general/Input';
import Button from '../../components/general/Button';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faKey, faUser } from "@fortawesome/free-solid-svg-icons";



export default function Login({ username, password, setUsername, setPassword }) {
	return (
		<div className="auth-form-body">
			<h6>Sign in with you account</h6>
			<Input
				label="Username:"
				type="text"
				value={username}
				setValue={setUsername}
				className="auth-field"
				icon={<FontAwesomeIcon icon={faUser} />}
			></Input>

			<Input
				label="Password:"
				type="text"
				value={password}
				setValue={setPassword}
				className="auth-field"
				icon={<FontAwesomeIcon icon={faKey} />}

			/>

			<Button 
			label="Sign In" 
			className="auth-submit"
			 icon={<FontAwesomeIcon icon={faKey} />}
			/>
		</div>
	);
}