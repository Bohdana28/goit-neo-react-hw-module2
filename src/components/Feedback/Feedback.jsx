import css from "./Feedback.module.css"

export default function Feedback({feedback, totalFeedback, positiveFeedback}) {
    return (
        <ul className={css.list}>
            <li className={css.item}>
                <p className={css.text}>Good: {feedback.good}</p>
            </li>
            <li className={css.item}>
                <p className={css.text}>Neutral: {feedback.neutral}</p>
            </li>
            <li className={css.item}>
                <p className={css.text}>Bad: {feedback.bad}</p>
            </li>
            <li className={css.item}>
                <p className={css.total}>Total: {totalFeedback}</p>
            </li>
            <li className={css.item}>
                <p>Positive: {positiveFeedback}</p>
            </li>

        </ul>
    );
}