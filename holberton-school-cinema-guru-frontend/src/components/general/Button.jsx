import './general.css'

export default function Button({ label, className, onClick, icon }) {
	return (
		<button type='submit' className={`btn ${className}`.trim()} onClick={onClick}>
			{icon ? <span className='button-icon'>{icon}</span> : null}
			<span className='btn-label'>{label}</span>
		</button>
	)
}