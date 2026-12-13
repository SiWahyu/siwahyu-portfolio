import CopyButton from "./CopyButton";

const EmailCopy = ({ email }) => {
  return (
    <div className="contact__direct">
      <a className="contact__email" href={`mailto:${email}`} translate="no">
        {email}
      </a>
      <CopyButton text={email} className="contact__copy" />
    </div>
  );
};

export default EmailCopy;
