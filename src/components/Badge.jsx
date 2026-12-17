function Badge({ text, variant = 'default' }) {
    if (!text) return null;

    return <span className={`badge badge-${variant}`}>{text}</span>;

}
export default Badge;