import "./components.css"

export default function Activity({ activity }) {
	return (
		<li className="activity-item">
			<p>
				<strong>{activity.user}</strong> {activity.action}{" "}
				<span className="activity-movie">{activity.movie}</span>
			</p>
			{activity.time && (
				<small className="activity-time">{activity.time}</small>
			)}
		</li>
	)
}