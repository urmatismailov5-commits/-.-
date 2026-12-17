function Header({storeName, subtitle }) {
    return (
        <header className="header">
            <div className="container header__inner">
             <h1 className="header__logo">{storeName}</h1>
             {subtitle && <p className="header__subtitle">{subtitle}</p>}
            </div>
        </header>
    );
}
export default Header;