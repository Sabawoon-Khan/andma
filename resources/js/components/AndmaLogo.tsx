import logo from '../../images/andma-web/andma-logo-nav.png';

export default function AndmaLogo({ className }: { className?: string }) {
    return <img src={logo} alt="" width={512} height={512} className={className} />;
}
