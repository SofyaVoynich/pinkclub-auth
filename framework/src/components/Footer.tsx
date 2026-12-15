export default function Footer() {
    function showPrivacy() {
        alert(
            "Privacy Policy\n\n" +
                "This educational project stores only demo session " +
                "information and theme preferences in your browser. " +
                "Passwords are not saved."
        );
    }

    function showTerms() {
        alert(
            "Terms of Service\n\n" +
                "This website is an educational project. " +
                "Please do not enter real passwords or personal data."
        );
    }
    return (
        <footer className="footer">
            <button type="button" id="privacy-button" className="text-button" onClick={showPrivacy}>
                Privacy Policy
            </button>

            <span aria-hidden="true">·</span>

            <button type="button" id="terms-button" className="text-button" onClick={showTerms}>
                Terms of Service
            </button>
        </footer>
    );
}
