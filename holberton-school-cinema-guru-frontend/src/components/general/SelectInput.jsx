import './general.css'

export default function SelectInput({ label, options, className, value, setValue }) {
	const handleSelect = (e) => {
		if (typeof setValue === 'function') setValue(e.target.value);
	};

	return (
		<div className={`select-input-wrapper ${className}`.trim()}>
			{label ? <label className='input-label'>{label}</label> : null}

			<select className='select-input' value={value ?? ''} onChange={handleSelect}>
				{options.map((opt, idx) => {
					const isObject = opt && typeof opt === 'object';
					const optionValue = isObject ? opt.value : opt;
					const optionLabel = isObject ? opt.label : String(opt);
					const disabled = isObject ? Boolean(opt.disabled) : false;

					return (
						<option key={`${optionValue}-${idx}`} value={optionValue} disabled={disabled}>{optionLabel}</option>
					);
				})}</select>


		</div>
	);
}