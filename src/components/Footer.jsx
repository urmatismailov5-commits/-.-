function Footer({ storeName }) {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
              <p> {year} {storeName}. Best prices!</p>
            </div>
        </footer>
    );
}

export default Footer;