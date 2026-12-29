import "./SectionHeader.css";

function SectionHeader({eyebrow, headingText, headingTag : Heading = "h2", buttonText, buttonAnchor}) {
    return (
        <div className="section-header">
            <div className="section-heading_wrapper">
                <div className="section-eyebrow">{eyebrow}</div>
                <Heading className="section-heading">{headingText}</Heading>
            </div>

            <div className="button-container">
                <a href={buttonAnchor}>{buttonText}</a>
            </div>
        </div>
    )
}

export default SectionHeader;