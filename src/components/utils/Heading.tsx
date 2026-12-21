interface HeadingProps {
    firstText: string;
    secondText?: string;
    className?: string;
    secondTextClassName?: string;
}

const Heading = ({
    firstText,
    secondText,
    className,
    secondTextClassName,
}: HeadingProps) => {
    return (
        <h3
            className={`font-unbounded text-4xl font-bold leading-[1.15] tracking-tight text-black sm:text-5xl lg:text-7xl ${className ?? ""}`}
        >
            {firstText}{" "}
            {secondText && (
                <span className={secondTextClassName ?? ""}>
                    {secondText}
                </span>
            )}
        </h3>
    );
};

export default Heading;