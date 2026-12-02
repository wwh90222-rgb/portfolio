import portrait from "./assets/director-suit.png";

export function DirectorCutout({ className, alt = "", loading }) {
    return <img className={`director-cutout ${className}`} src={portrait} width={1122} height={1402}
        alt={alt} loading={loading} decoding="async" />;
}
