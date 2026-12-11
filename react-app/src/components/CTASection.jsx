import { Link } from "react-router-dom";
import useLanguage from "../context/useLanguage";

export default function CTASection({ title, text, buttonLabel }) {
  const { path } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        <div className="cta-band">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <Link className="btn btn-primary" to={path("contact")}>
            {buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
