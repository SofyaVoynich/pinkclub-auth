export default function Logo() {
    return (
        <a className="logo" href="./" aria-label="Home">
            <svg viewBox="0 0 80 80" width="40" height="40" aria-hidden="true">
                <g fill="#edb8d0">
                    <ellipse cx="40" cy="23" rx="12" ry="19" />

                    <ellipse cx="40" cy="23" rx="12" ry="19" transform="rotate(120 40 40)" />

                    <ellipse cx="40" cy="23" rx="12" ry="19" transform="rotate(240 40 40)" />
                </g>

                <g fill="#bcd4ef">
                    <ellipse cx="40" cy="23" rx="12" ry="19" transform="rotate(60 40 40)" />

                    <ellipse cx="40" cy="23" rx="12" ry="19" transform="rotate(180 40 40)" />

                    <ellipse cx="40" cy="23" rx="12" ry="19" transform="rotate(300 40 40)" />
                </g>
                <circle cx="40" cy="40" r="10" fill="#fff2d7" />
            </svg>
        </a>
    );
}
