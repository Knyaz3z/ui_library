import './Button.scss';
import {colors, darkenColor} from './colors';

function Button({
                    children,
                    isLink = false,
                    href,
                    target,
                    onClick,
                    type = "button",
                    size = "medium",
                    variant = "primary", // primary, secondary, danger
                    bgColor,
                    color,
                    disabled = false,
                    fullWidth = false,
                    isLoading = false,
                    startIcon,
                    endIcon,
                    className = "",
                    style,
                    maxWidth,
                    hoverColor,
                    colorWhileHover,
                }) {

    // вычисляем фон и текст
    const defaultBg = bgColor ? (colors[bgColor] || bgColor) : (variant === "secondary" ? "transparent" : colors.blue);
    const bgHover = hoverColor ? hoverColor : darkenColor(defaultBg, 0.15);
    const textColor = color ? (colors[color] || color) : (variant === "secondary" ? colors.blue : "#fff");
    const hoverTextColor = colorWhileHover || textColor;

    const classes = [
        "button",
        `button--${size}`,
        `button--${variant}`,
        fullWidth ? "button--full" : "",
        disabled ? "button--disabled" : "",
        className
    ].join(" ");

    const content = (
        <>
            {startIcon && <span className="button__icon button__icon--start">{startIcon}</span>}
            {isLoading ? <span className="button__loader">⏳</span> : children}
            {endIcon && <span className="button__icon button__icon--end">{endIcon}</span>}
        </>
    );

    if (isLink) {
        return (
            <a
                href={href}
                target={target}
                onClick={onClick}
                className={classes}
                style={{
                    "--btn-bg": defaultBg,
                    "--btn-hover": bgHover,
                    "--btn-color": textColor,
                    "--colorWhileHover": hoverTextColor,
                    "--btn-bg-hover": bgHover,
                    maxWidth: fullWidth ? "100%" : maxWidth,
                    ...style
                }}
            >
                {content}
            </a>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={classes}
            style={{
                "--btn-bg": defaultBg,
                "--btn-hover": bgHover,
                "--btn-color": textColor,
                "--colorWhileHover": hoverTextColor,
                "--btn-bg-hover": bgHover,
                maxWidth: fullWidth ? "100%" : maxWidth,
                ...style
            }}
        >
            {content}
        </button>
    );
}

export default Button;
