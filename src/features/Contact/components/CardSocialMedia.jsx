const CardSocialMedia = ({ media }) => {
  return (
    <a
      className="contact__social-link"
      href={media.link}
      target="_blank"
      rel="noreferrer"
    >
      {media.name}
    </a>
  );
};

export default CardSocialMedia;
