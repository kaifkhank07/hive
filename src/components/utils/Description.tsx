interface DescriptionProps {
    text: string;
    className?: string;
}

const Description = ({ text, className }: DescriptionProps) => {
    return (
        <p className={`text-base leading-relaxed text-brown sm:text-lg ${className ?? ""}`}>
            {text}
        </p>
    );
};

export default Description;